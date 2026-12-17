import { Test, TestingModule } from '@nestjs/testing';
import { DeckService } from './deck.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Deck } from './entities/deck.entity';
import { EntityManager, Repository } from 'typeorm';
import { faker } from '@faker-js/faker';
import {
  NotFoundException,
  UnprocessableEntityException,
} from '@nestjs/common';
import { mockCards, mockDeck } from 'src/utils/test/mock-utils';

const deckId = faker.string.uuid();

describe('DeckService', () => {
  let service: DeckService;
  let deckRepo: jest.Mocked<Repository<Deck>>;

  let manager: jest.Mocked<EntityManager>;
  let lockedFind: jest.Mock;
  let update: jest.Mock;

  beforeEach(async () => {
    lockedFind = jest.fn();
    update = jest.fn();
    manager = {
      findOneOrFail: lockedFind,
      update,
    } as unknown as jest.Mocked<EntityManager>;

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DeckService,
        {
          provide: getRepositoryToken(Deck),
          useValue: {
            findOneOrFail: jest.fn(),
            create: jest.fn(),
            save: jest.fn(),
            manager: {
              transaction: jest.fn((run: (m: EntityManager) => unknown) =>
                run(manager),
              ),
            },
          },
        },
      ],
    }).compile();

    service = module.get<DeckService>(DeckService);
    deckRepo = module.get(getRepositoryToken(Deck));
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('DeckService.findById', () => {
    it('should find an existing deck with given id', async () => {
      const expectedDeck = mockDeck(deckId);
      deckRepo.findOneOrFail.mockResolvedValueOnce(expectedDeck);
      const result = await service.findById(deckId);
      expect(result).toStrictEqual(expectedDeck);
    });

    it('should throw NotFound if the id doesnt match', async () => {
      const deckId = faker.string.uuid();
      deckRepo.findOneOrFail.mockRejectedValue(
        new Error('could not find any entity of type Deck'),
      );
      await expect(service.findById(deckId)).rejects.toThrow(NotFoundException);
    });
  });

  describe('DeckService.createDeck', () => {
    it('should create a deck', async () => {
      const expectedDeck = mockDeck(deckId);
      deckRepo.create.mockReturnValueOnce(expectedDeck);
      deckRepo.save.mockResolvedValueOnce(expectedDeck);
      const result = await service.createDeck(true);
      expect(result).toStrictEqual(expectedDeck);
    });
  });

  describe('DeckService.drawCards', () => {
    it('should lock the deck and draw n cards from the top', async () => {
      const deck = mockDeck(deckId, true);
      const cards = mockCards();
      const drawn = faker.number.int({ min: 1, max: cards.length });
      lockedFind.mockResolvedValueOnce(deck);

      const cardsDrawn = await service.drawCards(manager, deckId, drawn);

      expect(lockedFind).toHaveBeenCalledWith(Deck, {
        where: { id: deckId },
        lock: { mode: 'pessimistic_write' },
      });
      expect(cardsDrawn).toStrictEqual(cards.slice(0, drawn));
      expect(update).toHaveBeenCalledWith(
        Deck,
        { id: deckId },
        { cards: cards.slice(drawn) },
      );
    });

    it('should throw UnprocessableEntity if theres less cards on the deck that its requested to be drawn', async () => {
      lockedFind.mockResolvedValueOnce(mockDeck(deckId, true));

      await expect(
        service.drawCards(manager, deckId, mockCards().length + 1),
      ).rejects.toThrow(UnprocessableEntityException);
      expect(update).not.toHaveBeenCalled();
    });
  });

  describe('DeckService.shuffleDeckById', () => {
    it('should shuffle deck', async () => {
      const deck = mockDeck(deckId, true);
      lockedFind.mockResolvedValueOnce(deck);
      deckRepo.findOneOrFail.mockResolvedValueOnce(deck);
      const response = await service.shuffleDeckById(deck.id);
      const sameLenght = deck.cards.length === response.cards.length;
      const differentOrder = deck.cards.some((item, i) => response[i] !== item);
      expect(sameLenght).toBeTruthy();
      expect(differentOrder).toBeTruthy();
      // expect to have the same cards
      expect([...deck.cards].sort()).toStrictEqual([...response.cards].sort());
    });
  });
});
