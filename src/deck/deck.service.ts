import { Injectable, UnprocessableEntityException } from '@nestjs/common';
import { Deck } from './entities/deck.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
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
    const deck = await this.findById(deckId);
    this.shuffle(deck.cards);
    return this.deckRepo.save(deck);
  }

  async drawCards(deck: Deck, numberOfCards: number): Promise<Array<Card>> {
    if (deck.cards.length < numberOfCards) {
      throw new UnprocessableEntityException(DRAW_ERROR_MESSAGE);
    }
    const cards = deck.cards.splice(0, numberOfCards);
    await this.deckRepo.update({ id: deck.id }, { cards: deck.cards });
    return cards;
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

  private shuffle(cards: Card[]): void {
    for (let i = cards.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [cards[i], cards[j]] = [cards[j], cards[i]];
    }
  }
}
