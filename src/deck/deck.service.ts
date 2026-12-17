import { Injectable, UnprocessableEntityException } from '@nestjs/common';
import { randomInt } from 'node:crypto';
import { Deck } from './entities/deck.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { EntityManager, Repository } from 'typeorm';
import { Card, Suit, Value } from '../utils/card.enum';
import handleDatabaseExceptions from 'src/utils/handle-database-exceptions';
import { DRAW_ERROR_MESSAGE } from 'src/utils/error-messages';

@Injectable()
export class DeckService {
  constructor(
    @InjectRepository(Deck)
    private readonly deckRepo: Repository<Deck>,
  ) {}

  async findById(deckId: string): Promise<Deck> {
    const deck = await this.deckRepo
      .findOneOrFail({ where: { id: deckId }, relations: ['game'] })
      .catch((e) => handleDatabaseExceptions(e));
    return deck;
  }

  async createDeck(shuffled: boolean): Promise<Deck> {
    const cards = this.generateStarterDeck(shuffled);
    const deck = this.deckRepo.create({ cards });
    return this.deckRepo.save(deck).catch((e) => handleDatabaseExceptions(e));
  }

  async shuffleDeckById(deckId: string): Promise<Deck> {
    await this.deckRepo.manager.transaction(async (manager) => {
      const deck = await this.lockDeck(manager, deckId);
      this.shuffle(deck.cards);
      await manager.update(Deck, { id: deckId }, { cards: deck.cards });
    });
    return this.findById(deckId);
  }

  /**
   * Removes cards from the top of the deck. Must run inside a transaction, so
   * that the caller can persist what it does with the cards atomically.
   */
  async drawCards(
    manager: EntityManager,
    deckId: string,
    numberOfCards: number,
  ): Promise<Array<Card>> {
    const deck = await this.lockDeck(manager, deckId);
    if (deck.cards.length < numberOfCards) {
      throw new UnprocessableEntityException(DRAW_ERROR_MESSAGE);
    }
    const cards = deck.cards.splice(0, numberOfCards);
    await manager.update(Deck, { id: deckId }, { cards: deck.cards });
    return cards;
  }

  /**
   * SELECT ... FOR UPDATE: other transactions that want to change this deck
   * wait until this one ends, so they never act on stale cards.
   */
  private lockDeck(manager: EntityManager, deckId: string): Promise<Deck> {
    return manager
      .findOneOrFail(Deck, {
        where: { id: deckId },
        lock: { mode: 'pessimistic_write' },
      })
      .catch((e) => handleDatabaseExceptions(e));
  }

  private generateStarterDeck(shuffled: boolean): Array<Card> {
    const cards: Card[] = [];

    for (const suit of Object.values(Suit)) {
      for (const value of Object.values(Value)) {
        cards.push({ suit, value });
      }
    }

    if (shuffled) {
      this.shuffle(cards);
    }

    return cards;
  }

  // Fisher-Yates with a cryptographically secure source: Math.random is
  // predictable, which is unacceptable for dealing cards.
  private shuffle(cards: Card[]): void {
    for (let i = cards.length - 1; i > 0; i--) {
      const j = randomInt(i + 1);
      [cards[i], cards[j]] = [cards[j], cards[i]];
    }
  }
}
