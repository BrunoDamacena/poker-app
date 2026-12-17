import { Test, TestingModule } from '@nestjs/testing';
import { GameService } from './game.service';
import { DeckService } from 'src/deck/deck.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Game } from './entities/game.entity';
import { Repository } from 'typeorm';
import { faker } from '@faker-js/faker/.';
import { mockDeck, mockGame } from 'src/utils/test/mock-utils';
import { NotFoundException } from '@nestjs/common';

const gameId = faker.string.uuid();

describe('GameService', () => {
  let service: GameService;
  let deckService: jest.Mocked<DeckService>;
  let gameRepo: jest.Mocked<Repository<Game>>;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        GameService,
        {
          provide: DeckService,
          useValue: {
            findById: jest.fn(),
            drawCards: jest.fn(),
          },
        },
        {
          provide: getRepositoryToken(Game),
          useValue: {
            findOneOrFail: jest.fn(),
            create: jest.fn(),
            save: jest.fn(),
          },
        },
      ],
    }).compile();

    service = module.get<GameService>(GameService);
    deckService = module.get(DeckService);
    gameRepo = module.get(getRepositoryToken(Game));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('GameService.findById', () => {
    it('should find an existing game with given id', async () => {
      const game = mockGame(gameId);
      gameRepo.findOneOrFail.mockResolvedValueOnce(game);
      const result = await service.findById(gameId);
      expect(result).toStrictEqual(game);
    });

    it('should throw NotFound if the id doesnt match', async () => {
      const gameId = faker.string.uuid();
      gameRepo.findOneOrFail.mockRejectedValueOnce(
        new Error('could not find any entity of type Game'),
      );
      await expect(service.findById(gameId)).rejects.toThrow(NotFoundException);
    });
  });

  describe('GameService.newGame', () => {
    it('should create a game', async () => {
      const deckId = faker.string.uuid();
      const deck = mockDeck(deckId, true);
      const game = mockGame(gameId);

      deckService.findById.mockResolvedValueOnce(deck);
      gameRepo.create.mockReturnValueOnce(game);
      gameRepo.save.mockResolvedValueOnce(game);

      const result = await service.newGame(deckId);
      expect(result).toStrictEqual(game);
    });
  });
});
