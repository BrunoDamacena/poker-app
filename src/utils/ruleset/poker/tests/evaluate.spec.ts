import { Suit, Value } from 'src/utils/card.enum';
import { sortHandsByStrength } from '../evaluate';
import {
  createHand,
  createCard,
  shouldRankAsCases,
  shouldCompareHands,
} from './evaluate-test-cases';

describe('Poker Hand Evaluator - evaluate.ts', () => {
  it('should throw error if the poker hand is incomplete', () => {
    const incompleteHand = createHand('incompleteHandUUID', [
      createCard(Value.ACE, Suit.SPADES),
      createCard(Value.KING, Suit.SPADES),
    ]);

    expect(() => sortHandsByStrength([incompleteHand])).toThrow(
      'The poker hand must contain five cards',
    );
  });

  it.each(shouldRankAsCases)(
    '%s → should rank as %s',
    (_, hand, expectedRank) => {
      const [evaluated] = sortHandsByStrength([hand]);
      expect(evaluated[0].rank).toBe(expectedRank);
    },
  );

  it.each(shouldCompareHands)('$description', ({ hands, expectedWinner }) => {
    const [, winners] = sortHandsByStrength(hands);
    expect(winners).toEqual(expect.arrayContaining(expectedWinner));
    expect(winners.length).toBe(expectedWinner.length);
  });
});
