import { Test, TestingModule } from '@nestjs/testing';
import { PokerHandService } from './poker-hand.service';
import { GameService } from 'src/game/game.service';
import { DeckService } from 'src/deck/deck.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Hand } from './entities/hand.entity';
import { EntityManager, Repository } from 'typeorm';
import { mockDeck, mockGame, mockHand } from 'src/utils/test/mock-utils';
import { faker } from '@faker-js/faker/.';
import { NotFoundException } from '@nestjs/common';

describe('PokerHandService', () => {
  let service: PokerHandService;
  let gameService: jest.Mocked<GameService>;
  let deckService: jest.Mocked<DeckService>;
  let handRepo: jest.Mocked<Repository<Hand>>;

  let manager: jest.Mocked<EntityManager>;

  beforeEach(async () => {
    manager = {
      create: jest.fn(),
      save: jest.fn(),
    } as unknown as jest.Mocked<EntityManager>;

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PokerHandService,
        {
          provide: GameService,
          useValue: {
            findById: jest.fn(),
          },
        },
        {
          provide: DeckService,
          useValue: {
            drawCards: jest.fn(),
          },
        },
        {
          provide: getRepositoryToken(Hand),
          useValue: {
            manager: {
              transaction: jest.fn((run: (m: EntityManager) => unknown) =>
                run(manager),
              ),
            },
            findAndCount: jest.fn(),
            findOneOrFail: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<PokerHandService>(PokerHandService);
    gameService = module.get(GameService);
    deckService = module.get(DeckService);
    handRepo = module.get(getRepositoryToken(Hand));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('PokerHandService.drawHand', () => {
    it('should draw a hand successfully', async () => {
      // asserting data
      const deckId = faker.string.uuid();
      const deck = mockDeck(deckId, true);
      const gameId = faker.string.uuid();
      const game = mockGame(gameId);
      game.deck = deck;
      const handId = faker.string.uuid();
      const drawnCards = deck.cards;
      const hand = mockHand(handId, game, drawnCards);

      // mocking units
      gameService.findById.mockResolvedValueOnce(game);
      deckService.drawCards.mockResolvedValueOnce(drawnCards);
      manager.create.mockReturnValueOnce(hand as never);
      manager.save.mockResolvedValueOnce(hand);

      const response = await service.drawHand(gameId);

      expect(hand).toStrictEqual(response);
    });
  });

  describe('PokerHandService.getHands', () => {
    it('should return all hands for a game', async () => {
      const gameId = faker.string.uuid();
      const hands = [mockHand(faker.string.uuid(), mockGame(gameId))];
      const count = hands.length;

      gameService.findById.mockResolvedValueOnce(mockGame(gameId));
      handRepo.findAndCount.mockResolvedValueOnce([hands, count]);

      const [resultHands, resultCount] = await service.getHands(gameId);

      expect(resultHands).toEqual(hands);
      expect(resultCount).toBe(count);
    });

    it('should return an empty array if no hands exist', async () => {
      const gameId = faker.string.uuid();
      gameService.findById.mockResolvedValueOnce(mockGame(gameId));
      handRepo.findAndCount.mockResolvedValueOnce([[], 0]);

      const [resultHands, resultCount] = await service.getHands(gameId);

      expect(resultHands).toEqual([]);
      expect(resultCount).toBe(0);
    });
  });

  describe('PokerHandService.getHandById', () => {
    it('should return a hand by id', async () => {
      const gameId = faker.string.uuid();
      const handId = faker.string.uuid();
      const hand = mockHand(handId, mockGame(gameId));

      handRepo.findOneOrFail.mockResolvedValueOnce(hand);

      const result = await service.getHandById(gameId, handId);

      expect(result).toEqual(hand);
    });

    it('should throw an error if the hand does not exist', async () => {
      const gameId = faker.string.uuid();
      const handId = faker.string.uuid();

      handRepo.findOneOrFail.mockRejectedValueOnce(
        new Error('could not find any entity of type Hand'),
      );

      await expect(service.getHandById(gameId, handId)).rejects.toThrow(
        NotFoundException,
      );
    });
  });
});
