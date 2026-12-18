# Poker Hand Evaluation API

![CI](https://github.com/BrunoDamacena/poker-app/actions/workflows/ci.yml/badge.svg)

A REST API that deals five-card poker hands and decides which one wins, built with NestJS, TypeORM
and PostgreSQL.

- Deals from a standard 52-card deck, with no jokers or wild cards
- Ranks any number of hands, with full tie-breaking
- Never deals the same card twice, even under concurrent requests

## Run it

```bash
docker compose up --build
```

The API listens on <http://localhost:3000> and its OpenAPI docs are at
<http://localhost:3000/api>. Ports 3000 and 5432 must be free.

## Play a game

```bash
# 1. Create a shuffled deck, which returns its id
curl -X POST "localhost:3000/decks?shuffled=true"

# 2. Start a game with that deck
curl -X POST localhost:3000/games -H "Content-Type: application/json" -d '{"deck_id": "<deckId>"}'

# 3. Deal two or more hands
curl -X POST localhost:3000/games/<gameId>/hands
curl -X POST localhost:3000/games/<gameId>/hands

# 4. Find the winner
curl localhost:3000/games/<gameId>/evaluation
```

The evaluation lists the hands from strongest to weakest, and the ids of the winners:

```json
{
  "hands": [
    {
      "id": "…",
      "rank": "Two Pair",
      "cards": [{ "suit": "hearts", "value": "K" }, "…"]
    },
    { "id": "…", "rank": "High Card", "cards": ["…"] }
  ],
  "winners": ["…"]
}
```

## Endpoints

| Method  | Path                             | Description                                |
| ------- | -------------------------------- | ------------------------------------------ |
| `POST`  | `/decks?shuffled=true\|false`    | Create a deck (unshuffled by default)      |
| `GET`   | `/decks/{deckId}`                | Show a deck and how many cards remain      |
| `PATCH` | `/decks/{deckId}/shuffle`        | Shuffle the remaining cards                |
| `POST`  | `/games`                         | Start a game with a deck (`{ "deck_id" }`) |
| `GET`   | `/games/{gameId}`                | Show a game and its hands                  |
| `POST`  | `/games/{gameId}/hands`          | Deal a five-card hand                      |
| `GET`   | `/games/{gameId}/hands`          | List the hands of a game                   |
| `GET`   | `/games/{gameId}/hands/{handId}` | Show one hand                              |
| `GET`   | `/games/{gameId}/evaluation`     | Rank the hands and name the winners        |
| `GET`   | `/health`                        | Check the API and its database             |

| Status | When                                                        |
| ------ | ----------------------------------------------------------- |
| `400`  | Malformed id, invalid value or unknown field                |
| `404`  | Unknown deck, game or hand                                  |
| `409`  | The deck already belongs to another game                    |
| `422`  | Fewer than five cards left, or fewer than two hands to rank |

## Rules

Hands follow the standard
[list of poker hands](https://en.wikipedia.org/wiki/List_of_poker_hands), from High Card to Royal
Flush. Hands of the same rank are compared by their grouped cards first and then by kickers. In
`A-2-3-4-5` the ace is low, so it is the weakest straight. Suits never break a tie: hands of equal
strength all win.

## Design

![ER diagram](public/images/er-diagram.png)

Dealing a hand:

```mermaid
sequenceDiagram
    participant Client
    participant API
    participant DB as PostgreSQL
    Client->>API: POST /games/{gameId}/hands
    API->>DB: Find the game and its deck
    API->>DB: BEGIN
    API->>DB: SELECT deck FOR UPDATE
    alt at least five cards remain
        API->>DB: Remove five cards from the deck
        API->>DB: Insert the hand
        API->>DB: COMMIT
        API-->>Client: 201 hand
    else not enough cards
        API->>DB: ROLLBACK
        API-->>Client: 422
    end
```

**The deck row is locked while it changes.** A draw reads the deck, removes cards and writes it
back. Without a lock, simultaneous requests read the same cards and deal them twice. Drawing and
shuffling take `SELECT ... FOR UPDATE`, so changes to one deck happen one at a time while other
decks are unaffected. The hand is saved in the same transaction, so cards never leave the deck
without being recorded.

**Secure shuffle.** Fisher-Yates using `crypto.randomInt`. `Math.random` is predictable, which is
unacceptable for dealing cards.

**The evaluator is separate from the framework.** The ranking rules are plain functions in
`src/utils/ruleset/poker`, independent of HTTP and the database.

**Locking is tested against a real database.** Mocks cannot show a race condition, so the
end-to-end tests start PostgreSQL with Testcontainers and send concurrent requests.

## Development

Requires Node.js 22, Yarn 1 and Docker.

```bash
yarn install
cp .env.example .env
docker compose up -d postgres
yarn start:dev
```

```bash
yarn test       # unit tests
yarn test:e2e   # end-to-end tests (needs Docker)
yarn test:cov   # coverage
```

## Database migrations

The schema changes only through migrations, which the app applies on startup. After changing an
entity, generate a migration and add its class to `src/typeorm.config.ts`:

```bash
yarn migration:generate src/migrations/DescribeTheChange
```

An end-to-end test fails if the entities and migrations no longer match. A database created before
migrations existed has to be recreated once, which deletes its data: `docker compose down -v`.

## Known limitations

- Migrations run when the app starts. With several instances, they should run once as a release
  step instead.
- No authentication: any client can see the hands of any game.
- Dealing is not idempotent, so a retried request deals a new hand.

## License

[MIT](LICENSE)
