import { Hand } from 'src/poker-hand/entities/hand.entity';
import { Card, Value } from 'src/utils/card.enum';
import {
  EvaluatedHand,
  HandRank,
  valueOrder,
} from 'src/utils/ruleset/poker/evaluated-hand-interface';
import { evaluate } from './ruleset';

const POKER_CARDS = 5;

/**
 * Right now, it only validates the length of the hand.
 * In the future, more validations can be added if necessary
 * @param cards
 */
const validateHand = (cards: Card[]) => {
  if (cards.length !== POKER_CARDS) {
    throw new Error('The poker hand must contain five cards');
  }
};

/**
 * Evaluate all possible poker hands and return it
 * @param hand
 * @returns EvaluatedHand
 */
const evaluateHand = (hand: Hand): EvaluatedHand => {
  const cards = hand.cards;
  validateHand(cards);

  // first, get all suits and values from cards in hand
  const suits = cards.map((c) => c.suit);
  const values = cards.map((c) => valueOrder[c.value]).sort((a, b) => b - a);

  // now, map how many times each value appears on the hand
  const valueCounts = getValueCounts(values);

  // sort the hand to group by repeated values, then order by best kickers
  const counts = getSortedCounts(valueCounts);

  // get the rank of the hand
  const rank = evaluate(suits, values, counts);

  // transform each card into a number, to be used in tie breaking
  let rankedValues = getRankedValues(counts);

  // if the hand is a straight or straight flush, we only need the high card for tie breaking
  // this will only be used when comparing hands of the same rank
  // also, there's an edge case for the ace-low straight (A, 2, 3, 4, 5)
  if (rank === HandRank.STRAIGHT || rank === HandRank.STRAIGHT_FLUSH) {
    rankedValues = [getStraightHighCard(values)];
  }

  return {
    id: hand.id,
    cards,
    rank,
    rankedValues,
  };
};

const getValueCounts = (values: number[]): Map<number, number> => {
  const valueCounts = new Map<number, number>();
  values.forEach((v) => valueCounts.set(v, (valueCounts.get(v) ?? 0) + 1));
  return valueCounts;
};

const getSortedCounts = (valueCounts: Map<number, number>) => {
  return [...valueCounts.entries()].sort((a, b) => {
    // Sort by count DESC, then value DESC
    if (b[1] !== a[1]) return b[1] - a[1];
    return b[0] - a[0];
  });
};

const getRankedValues = (counts: [number, number][]) => {
  return counts.flatMap(
    ([val, count]): number => Array(count).fill(val) as unknown as number,
  );
};

const getStraightHighCard = (values: number[]): number => {
  const sorted = [...new Set(values)].sort((a, b) => b - a);
  const hasAceLowStraight =
    sorted.includes(valueOrder[Value.ACE]) &&
    sorted.includes(valueOrder[Value.TWO]) &&
    sorted.includes(valueOrder[Value.THREE]) &&
    sorted.includes(valueOrder[Value.FOUR]) &&
    sorted.includes(valueOrder[Value.FIVE]);

  return hasAceLowStraight ? valueOrder[Value.FIVE] : sorted[0];
};

const compareHands = (handA: EvaluatedHand, handB: EvaluatedHand): number => {
  const rankOrder = Object.values(HandRank);

  const rankDiff =
    rankOrder.indexOf(handB.rank) - rankOrder.indexOf(handA.rank);
  if (rankDiff !== 0) return rankDiff;

  // tie breakers, first by the highest ranked card
  for (let i = 0; i < POKER_CARDS; i++) {
    const valA = handA.rankedValues[i] ?? 0;
    const valB = handB.rankedValues[i] ?? 0;
    if (valA !== valB) return valB - valA;
  }

  return 0; // completely equal hands
};

export function sortHandsByStrength(
  hands: Hand[],
): [EvaluatedHand[], string[]] {
  const evaluated: EvaluatedHand[] = [];

  for (const hand of hands) {
    evaluated.push(evaluateHand(hand));
  }

  evaluated.sort((a, b) => compareHands(a, b));

  const winners = getWinners(evaluated);

  return [evaluated, winners];
}

const getWinners = (evaluated: EvaluatedHand[]) =>
  evaluated.filter((h) => compareHands(h, evaluated[0]) === 0).map((h) => h.id);
