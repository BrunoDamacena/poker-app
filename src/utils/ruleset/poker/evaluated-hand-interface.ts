import { Card, Value } from '../../card.enum';

export const valueOrder: Record<Value, number> = {
  [Value.TWO]: 0,
  [Value.THREE]: 1,
  [Value.FOUR]: 2,
  [Value.FIVE]: 3,
  [Value.SIX]: 4,
  [Value.SEVEN]: 5,
  [Value.EIGHT]: 6,
  [Value.NINE]: 7,
  [Value.TEN]: 8,
  [Value.JACK]: 9,
  [Value.QUEEN]: 10,
  [Value.KING]: 11,
  [Value.ACE]: 12,
};

export enum HandRank {
  HIGH_CARD = 'High Card',
  ONE_PAIR = 'One Pair',
  TWO_PAIR = 'Two Pair',
  THREE_OF_A_KIND = 'Three of a Kind',
  STRAIGHT = 'Straight',
  FLUSH = 'Flush',
  FULL_HOUSE = 'Full House',
  FOUR_OF_A_KIND = 'Four of a Kind',
  STRAIGHT_FLUSH = 'Straight Flush',
  ROYAL_FLUSH = 'Royal Flush',
}

export interface EvaluatedHand {
  id: string;
  rank: HandRank;
  cards: Card[];
  rankedValues: number[]; // used for facilitating tie breakers
}
