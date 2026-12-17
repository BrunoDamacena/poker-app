import { Test, TestingModule } from '@nestjs/testing';
import { DeckService } from './deck.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Deck } from './entities/deck.entity';
import { Repository, UpdateResult } from 'typeorm';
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

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        DeckService,
        {
          provide: getRepositoryToken(Deck),
          useValue: {
            findOneOrFail: jest.fn(),
            create: jest.fn(),
            save: jest.fn(),
            update: jest.fn(),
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
    it('should draw n cards from deck', async () => {
      const deck = mockDeck(deckId, true);
      const cards = mockCards();
      const drawn = faker.number.int({ min: 1, max: cards.length });
      deckRepo.update.mockResolvedValueOnce({} as UpdateResult);

      const cardsDrawn = await service.drawCards(deck, drawn);
      expect(cardsDrawn).toHaveLength(drawn);
      expect(deck.cards).toHaveLength(mockCards().length - drawn);
      expect(cardsDrawn).toStrictEqual(cards.splice(0, drawn));
    });

    it('should throw UnprocessableEntity if theres less cards on the deck that its requested to be drawn', async () => {
      const deck = mockDeck(deckId, true);
      const cards = mockCards();
      const drawn = faker.number.int({ min: cards.length + 1 });
      await expect(service.drawCards(deck, drawn)).rejects.toThrow(
        UnprocessableEntityException,
      );
    });
  });

  describe('DeckService.shuffleDeckById', () => {
    it('should shuffle deck', async () => {
      const deck = mockDeck(deckId, true);
      deckRepo.findOneOrFail.mockResolvedValueOnce(deck);
      deckRepo.save.mockResolvedValueOnce(deck);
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
