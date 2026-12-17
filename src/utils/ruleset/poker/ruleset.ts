import { Suit, Value } from 'src/utils/card.enum';
import { HandRank, valueOrder } from './evaluated-hand-interface';

export const evaluate = (
  suits: Suit[],
  values: number[],
  counts: [number, number][],
): HandRank => {
  const uniqueValues = [...new Set(values)];

  if (isRoyalFlush(suits, uniqueValues, values)) {
    return HandRank.ROYAL_FLUSH;
  }

  if (isStraightFlush(suits, uniqueValues, values)) {
    return HandRank.STRAIGHT_FLUSH;
  }

  if (isFourOfAKind(counts)) {
    return HandRank.FOUR_OF_A_KIND;
  }

  if (isFullHouse(counts)) {
    return HandRank.FULL_HOUSE;
  }

  if (isFlush(suits)) {
    return HandRank.FLUSH;
  }

  if (isStraight(uniqueValues, values)) {
    return HandRank.STRAIGHT;
  }

  if (isThreeOfAKind(counts)) {
    return HandRank.THREE_OF_A_KIND;
  }

  if (isTwoPair(counts)) {
    return HandRank.TWO_PAIR;
  }

  if (isPair(counts)) {
    return HandRank.ONE_PAIR;
  }

  return HandRank.HIGH_CARD;
};

const isRoyalFlush = (
  suits: Suit[],
  uniqueValues: number[],
  values: number[],
): boolean =>
  isFlush(suits) &&
  isStraight(uniqueValues, values) &&
  values.includes(valueOrder[Value.ACE]) &&
  values.includes(valueOrder[Value.TEN]);

const isStraightFlush = (
  suits: Suit[],
  uniqueValues: number[],
  values: number[],
): boolean => isFlush(suits) && isStraight(uniqueValues, values);

const isFourOfAKind = (counts: [number, number][]): boolean =>
  counts[0][1] === 4;

const isFlush = (suits: Suit[]): boolean => suits.every((s) => s === suits[0]);

const isStraight = (uniqueValues: number[], values: number[]): boolean => {
  return (
    uniqueValues.length === 5 &&
    (uniqueValues[0] - uniqueValues[4] === 4 || // deals with every possible sequence
      (uniqueValues.includes(valueOrder[Value.ACE]) && // deals with special case A-2-3-4-5
        values.includes(valueOrder[Value.TWO]) &&
        values.includes(valueOrder[Value.THREE]) &&
        values.includes(valueOrder[Value.FOUR]) &&
        values.includes(valueOrder[Value.FIVE])))
  );
};

const isFullHouse = (counts: [number, number][]): boolean =>
  counts[0][1] === 3 && counts[1][1] === 2;

const isThreeOfAKind = (counts: [number, number][]): boolean =>
  counts[0][1] === 3;

const isTwoPair = (counts: [number, number][]): boolean =>
  counts[0][1] === 2 && counts[1][1] === 2;

const isPair = (counts: [number, number][]): boolean => counts[0][1] === 2;
