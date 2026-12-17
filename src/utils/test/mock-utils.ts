import { Deck } from 'src/deck/entities/deck.entity';
import { Game } from 'src/game/entities/game.entity';
import { Card, Value, Suit } from '../card.enum';
import { faker } from '@faker-js/faker/.';
import { Hand } from 'src/poker-hand/entities/hand.entity';

export const mockCards = (): Card[] => [
  { value: Value.ACE, suit: Suit.SPADES },
  { value: Value.KING, suit: Suit.SPADES },
  { value: Value.QUEEN, suit: Suit.SPADES },
  { value: Value.JACK, suit: Suit.SPADES },
  { value: Value.TEN, suit: Suit.SPADES },
];

export const mockDeck = (id: string, withCards: boolean = false): Deck => ({
  id,
  cards: withCards ? mockCards() : [],
  game: {} as Game,
  createdAt: new Date(),
});

export const mockGame = (id: string, hands: Hand[] = []): Game => ({
  id,
  deck: mockDeck(faker.string.uuid()),
  hands,
  createdAt: new Date(),
});

export const mockHand = (id: string, game: Game, cards: Card[] = []): Hand => ({
  id,
  game,
  cards,
  createdAt: new Date(),
});
