import { Test, TestingModule } from '@nestjs/testing';
import { GameService } from 'src/game/game.service';
import { PokerHandEvaluationService } from './poker-hand-evaluation.service';
import { EVALUATE_ERROR_MESSAGE } from 'src/utils/error-messages';
import { faker } from '@faker-js/faker/.';
import { mockGame, mockHand } from 'src/utils/test/mock-utils';
import { Hand } from './entities/hand.entity';
import { Card, Suit, Value } from 'src/utils/card.enum';

describe('PokerHandEvaluationService', () => {
  let service: PokerHandEvaluationService;
  let gameService: jest.Mocked<GameService>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PokerHandEvaluationService,
        {
          provide: GameService,
          useValue: {
            findById: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<PokerHandEvaluationService>(
      PokerHandEvaluationService,
    );
    gameService = module.get(GameService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('PokerHandEvaluationService.evaluate', () => {
    it('should throw an error if there are not enough hands', async () => {
      const gameId = faker.string.uuid();
      let game = mockGame(gameId, []); // Mock game with no hands
      gameService.findById = jest.fn().mockResolvedValue(game);

      await expect(service.evaluate(gameId)).rejects.toThrow(
        EVALUATE_ERROR_MESSAGE,
      );

      const hands: Hand[] = [mockHand(faker.string.uuid(), game)];
      game = mockGame(gameId, hands); // Mock game with one hand
      await expect(service.evaluate(gameId)).rejects.toThrow(
        EVALUATE_ERROR_MESSAGE,
      );
    });

    /** no need to extensively test the validation here
     *  because it is already tested in evaluate.spec.ts
     */
    it('should evaluate hands and return winners', async () => {
      const gameId = faker.string.uuid();
      const hand1: Card[] = [
        { value: Value.ACE, suit: Suit.SPADES },
        { value: Value.KING, suit: Suit.SPADES },
        { value: Value.QUEEN, suit: Suit.SPADES },
        { value: Value.JACK, suit: Suit.SPADES },
        { value: Value.TEN, suit: Suit.SPADES },
      ]; // Example of a straight flush
      const hand1Id = faker.string.uuid();
      const hand2: Card[] = [
        { value: Value.ACE, suit: Suit.HEARTS },
        { value: Value.ACE, suit: Suit.DIAMONDS },
        { value: Value.QUEEN, suit: Suit.HEARTS },
        { value: Value.QUEEN, suit: Suit.CLUBS },
        { value: Value.QUEEN, suit: Suit.SPADES },
      ]; // Example of a full house
      const hand2Id = faker.string.uuid();

      const hands: Hand[] = [
        mockHand(hand1Id, mockGame(gameId), hand1),
        mockHand(hand2Id, mockGame(gameId), hand2),
      ];
      const game = mockGame(gameId, hands);
      gameService.findById = jest.fn().mockResolvedValue(game);

      const result = await service.evaluate(gameId);

      expect(result).toHaveProperty('hands');
      expect(result.hands.length).toBeGreaterThan(0);
      expect(result).toHaveProperty('winners');
      expect(Array.isArray(result.winners)).toBe(true);
      expect(result.winners).toStrictEqual([hand1Id]); // Assuming hand1 is stronger than hand2
    });
  });
});
