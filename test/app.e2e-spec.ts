import { INestApplication } from '@nestjs/common';
import { Test } from '@nestjs/testing';
import {
  PostgreSqlContainer,
  StartedPostgreSqlContainer,
} from '@testcontainers/postgresql';
import * as request from 'supertest';
import { DataSource } from 'typeorm';
import { configureApp } from '../src/app.setup';

const UNKNOWN_ID = '00000000-0000-4000-8000-000000000000';

type Card = { suit: string; value: string };
const key = (card: Card) => `${card.value}-${card.suit}`;

// The parts of the response bodies that the tests read.
interface Body {
  id: string;
  status: string;
  amount: number;
  remaining_cards: number;
  cards: Card[];
  winners: string[];
  hands: { rank: string; cards: Card[] }[];
}
const read = (response: { body: unknown }) => response.body as Body;

describe('Poker API (e2e)', () => {
  let database: StartedPostgreSqlContainer;
  let app: INestApplication;
  let url: string;

  beforeAll(async () => {
    database = await new PostgreSqlContainer('postgres:16').start();
    process.env.DB_HOST = database.getHost();
    process.env.DB_PORT = String(database.getPort());
    process.env.DB_USER = database.getUsername();
    process.env.DB_PASSWORD = database.getPassword();
    process.env.DB_NAME = database.getDatabase();

    // Imported here because the database config reads the environment on load.
    const { AppModule } = await import('../src/app.module');
    const moduleRef = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();
    app = moduleRef.createNestApplication();
    configureApp(app);
    await app.listen(0);
    url = await app.getUrl();
  }, 180_000);

  afterAll(async () => {
    await app?.close();
    await database?.stop();
  });

  const createDeck = async (query = ''): Promise<string> =>
    read(await request(url).post(`/decks${query}`).expect(201)).id;
  const createGame = async (deckId: string): Promise<string> =>
    read(
      await request(url).post('/games').send({ deck_id: deckId }).expect(201),
    ).id;
  const newGame = async (query = '') => {
    const deckId = await createDeck(query);
    return { deckId, gameId: await createGame(deckId) };
  };
  const draw = (gameId: string) => request(url).post(`/games/${gameId}/hands`);
  const remaining = async (deckId: string): Promise<number> =>
    read(await request(url).get(`/decks/${deckId}`).expect(200))
      .remaining_cards;

  it('has a migration for every entity change', async () => {
    const pending = await app
      .get(DataSource)
      .driver.createSchemaBuilder()
      .log();

    expect(pending.upQueries.map(({ query }) => query)).toEqual([]);
  });

  it('reports the database as healthy', async () => {
    const body = read(await request(url).get('/health').expect(200));
    expect(body.status).toBe('ok');
  });

  it('plays a game from deck to winner', async () => {
    const { deckId, gameId } = await newGame();

    const first = read(await draw(gameId).expect(201));
    await request(url).get(`/games/${gameId}/evaluation`).expect(422);
    const second = read(await draw(gameId).expect(201));

    // An unshuffled deck starts with the hearts, from the ace upwards.
    expect(first.cards.map(key)).toEqual(
      ['A', '2', '3', '4', '5'].map((value) => `${value}-hearts`),
    );
    expect(await remaining(deckId)).toBe(42);

    const hands = read(
      await request(url).get(`/games/${gameId}/hands`).expect(200),
    );
    expect(hands.amount).toBe(2);
    await request(url).get(`/games/${gameId}/hands/${second.id}`).expect(200);

    const evaluation = read(
      await request(url).get(`/games/${gameId}/evaluation`).expect(200),
    );
    // 6 to 10 of hearts beats ace to 5 of hearts.
    expect(evaluation.winners).toEqual([second.id]);
    expect(evaluation.hands[0].rank).toBe('Straight Flush');
  });

  it.each([
    ['', false],
    ['?shuffled=false', false],
    ['?shuffled=0', false],
    ['?shuffled=true', true],
    ['?shuffled=1', true],
  ])('creates a deck with "%s", shuffled: %s', async (query, shuffled) => {
    const { gameId } = await newGame(query);
    const hands = [
      read(await draw(gameId).expect(201)),
      read(await draw(gameId).expect(201)),
    ];
    const ordered = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10'].map(
      (value) => `${value}-hearts`,
    );

    const dealt = hands.flatMap((hand) => hand.cards.map(key));

    // The chance of a shuffle keeping the top ten cards in place is negligible.
    expect(dealt.join() !== ordered.join()).toBe(shuffled);
  });

  it('rejects a shuffled value that is not a boolean', async () => {
    await request(url).post('/decks?shuffled=yes').expect(400);
  });

  it('rejects unknown fields', async () => {
    await request(url).post('/decks?shufled=true').expect(400);
    const deckId = await createDeck();
    await request(url)
      .post('/games')
      .send({ deck_id: deckId, players: 2 })
      .expect(400);
  });

  it('shuffles an existing deck, keeping the same cards', async () => {
    const deckId = await createDeck();
    const body = read(
      await request(url).patch(`/decks/${deckId}/shuffle`).expect(200),
    );
    expect(body.remaining_cards).toBe(52);
  });

  it('allows one game per deck', async () => {
    const { deckId } = await newGame();
    await request(url).post('/games').send({ deck_id: deckId }).expect(409);
  });

  it('stops dealing when fewer than five cards remain', async () => {
    const { deckId, gameId } = await newGame();
    for (let i = 0; i < 10; i++) {
      await draw(gameId).expect(201);
    }
    await draw(gameId).expect(422);
    expect(await remaining(deckId)).toBe(2);
  });

  describe('concurrent requests', () => {
    it('never deals the same card twice', async () => {
      const { deckId, gameId } = await newGame('?shuffled=true');

      const responses = await Promise.all(
        Array.from({ length: 20 }, () => draw(gameId)),
      );

      const dealt = responses
        .filter((response) => response.status === 201)
        .flatMap((response) => read(response).cards.map(key));
      expect(dealt).toHaveLength(50);
      expect(new Set(dealt).size).toBe(50);
      expect(
        responses.filter((response) => response.status === 422),
      ).toHaveLength(10);
      expect(await remaining(deckId)).toBe(2);
    });

    it('does not put dealt cards back when a shuffle races a draw', async () => {
      const { deckId, gameId } = await newGame();

      await Promise.all(
        Array.from({ length: 10 }, () => [
          draw(gameId).expect(201),
          request(url).patch(`/decks/${deckId}/shuffle`).expect(200),
        ]).flat(),
      );

      expect(await remaining(deckId)).toBe(2);
      const body = read(
        await request(url).get(`/games/${gameId}/hands`).expect(200),
      );
      const dealt = body.hands.flatMap((hand) => hand.cards.map(key));
      expect(new Set(dealt).size).toBe(50);
    });
  });

  it('rejects unknown and malformed ids', async () => {
    await request(url).get(`/decks/${UNKNOWN_ID}`).expect(404);
    await request(url).get(`/games/${UNKNOWN_ID}`).expect(404);
    await draw(UNKNOWN_ID).expect(404);
    await request(url).get('/decks/nope').expect(400);
    await request(url).post('/games').send({ deck_id: 'nope' }).expect(400);
  });
});
