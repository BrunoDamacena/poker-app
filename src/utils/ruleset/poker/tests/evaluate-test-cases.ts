import { Hand } from 'src/poker-hand/entities/hand.entity';
import { Value, Suit, Card } from 'src/utils/card.enum';
import { HandRank } from '../evaluated-hand-interface';
import { Game } from 'src/game/entities/game.entity';

export const createCard = (value: Value, suit: Suit): Card => ({ value, suit });
export const createHand = (id: string, cards: Card[]): Hand => ({
  id,
  cards,
  game: new Game(),
  createdAt: new Date(),
});

// Hand creation functions for different poker hands

const royalFlush = (suit: Suit = Suit.SPADES) => [
  createCard(Value.ACE, suit),
  createCard(Value.KING, suit),
  createCard(Value.QUEEN, suit),
  createCard(Value.JACK, suit),
  createCard(Value.TEN, suit),
];

const straightFlush = (
  suit: Suit = Suit.SPADES,
  highCard: Value = Value.KING,
) => {
  if (highCard === Value.KING) {
    return [
      createCard(Value.KING, suit),
      createCard(Value.QUEEN, suit),
      createCard(Value.JACK, suit),
      createCard(Value.TEN, suit),
      createCard(Value.NINE, suit),
    ];
  }

  if (highCard === Value.FIVE) {
    return [
      createCard(Value.ACE, suit),
      createCard(Value.TWO, suit),
      createCard(Value.THREE, suit),
      createCard(Value.FOUR, suit),
      createCard(Value.FIVE, suit),
    ];
  }

  return [
    createCard(Value.QUEEN, suit),
    createCard(Value.JACK, suit),
    createCard(Value.TEN, suit),
    createCard(Value.NINE, suit),
    createCard(Value.EIGHT, suit),
  ];
};

const fourOfAKind = (card: Value = Value.ACE, kicker: Value = Value.KING) => [
  createCard(card, Suit.SPADES),
  createCard(card, Suit.HEARTS),
  createCard(card, Suit.CLUBS),
  createCard(card, Suit.CLUBS),
  createCard(kicker, Suit.DIAMONDS),
];

const fullHouse = (lead: Value = Value.ACE, over: Value = Value.KING) => [
  createCard(lead, Suit.SPADES),
  createCard(lead, Suit.HEARTS),
  createCard(lead, Suit.CLUBS),
  createCard(over, Suit.CLUBS),
  createCard(over, Suit.DIAMONDS),
];

const flush = (suit: Suit = Suit.SPADES, highCard: Value = Value.ACE) => [
  createCard(highCard, suit),
  createCard(Value.TWO, suit),
  createCard(Value.THREE, suit),
  createCard(Value.FIVE, suit),
  createCard(Value.SIX, suit),
];

const straight = (highCard: Value = Value.ACE) => {
  if (highCard === Value.ACE) {
    return [
      createCard(Value.ACE, Suit.CLUBS),
      createCard(Value.KING, Suit.DIAMONDS),
      createCard(Value.QUEEN, Suit.HEARTS),
      createCard(Value.JACK, Suit.DIAMONDS),
      createCard(Value.TEN, Suit.SPADES),
    ];
  }

  if (highCard === Value.FIVE) {
    return [
      createCard(Value.ACE, Suit.CLUBS),
      createCard(Value.TWO, Suit.DIAMONDS),
      createCard(Value.THREE, Suit.HEARTS),
      createCard(Value.FOUR, Suit.DIAMONDS),
      createCard(Value.FIVE, Suit.SPADES),
    ];
  }

  return [
    createCard(Value.KING, Suit.CLUBS),
    createCard(Value.QUEEN, Suit.DIAMONDS),
    createCard(Value.JACK, Suit.HEARTS),
    createCard(Value.TEN, Suit.DIAMONDS),
    createCard(Value.NINE, Suit.SPADES),
  ];
};

const threeOfAKind = (three: Value = Value.ACE, kicker: Value = Value.FIVE) => [
  createCard(three, Suit.CLUBS),
  createCard(three, Suit.DIAMONDS),
  createCard(three, Suit.HEARTS),
  createCard(kicker, Suit.DIAMONDS),
  createCard(Value.TWO, Suit.SPADES),
];

const twoPair = (
  pairOne: Value = Value.ACE,
  pairTwo: Value = Value.KING,
  kicker: Value = Value.TWO,
) => [
  createCard(pairOne, Suit.CLUBS),
  createCard(pairOne, Suit.DIAMONDS),
  createCard(pairTwo, Suit.HEARTS),
  createCard(pairTwo, Suit.DIAMONDS),
  createCard(kicker, Suit.SPADES),
];

const onePair = (pair: Value = Value.ACE, kicker: Value = Value.FOUR) => [
  createCard(pair, Suit.CLUBS),
  createCard(pair, Suit.DIAMONDS),
  createCard(kicker, Suit.HEARTS),
  createCard(Value.THREE, Suit.DIAMONDS),
  createCard(Value.TWO, Suit.SPADES),
];

const highCard = (high: Value = Value.ACE) => [
  createCard(high, Suit.CLUBS),
  createCard(Value.SIX, Suit.DIAMONDS),
  createCard(Value.FOUR, Suit.HEARTS),
  createCard(Value.THREE, Suit.DIAMONDS),
  createCard(Value.TWO, Suit.SPADES),
];

// handle some edge cases, as A->5 straights, and all possible Royal Flushs
export const shouldRankAsCases: [string, Hand, HandRank][] = [
  [
    'Royal Flush',
    createHand('rf', royalFlush(Suit.HEARTS)),
    HandRank.ROYAL_FLUSH,
  ],
  [
    'Royal Flush',
    createHand('rf', royalFlush(Suit.DIAMONDS)),
    HandRank.ROYAL_FLUSH,
  ],
  [
    'Royal Flush',
    createHand('rf', royalFlush(Suit.CLUBS)),
    HandRank.ROYAL_FLUSH,
  ],
  ['Royal Flush', createHand('rf', royalFlush()), HandRank.ROYAL_FLUSH],
  [
    'Straight Flush',
    createHand('sf', straightFlush()),
    HandRank.STRAIGHT_FLUSH,
  ],
  [
    'Straight Flush',
    createHand('sf', straightFlush(Suit.CLUBS, Value.FIVE)),
    HandRank.STRAIGHT_FLUSH,
  ],
  ['Four of a Kind', createHand('fk', fourOfAKind()), HandRank.FOUR_OF_A_KIND],
  ['Full House', createHand('fh', fullHouse()), HandRank.FULL_HOUSE],
  ['Flush', createHand('fl', flush()), HandRank.FLUSH],
  ['Straight', createHand('st', straight()), HandRank.STRAIGHT],
  ['Straight', createHand('st', straight(Value.FIVE)), HandRank.STRAIGHT],
  [
    'Three of a Kind',
    createHand('tk', threeOfAKind(Value.JACK)),
    HandRank.THREE_OF_A_KIND,
  ],
  [
    'Two Pair',
    createHand('tp', twoPair(Value.NINE, Value.FIVE)),
    HandRank.TWO_PAIR,
  ],
  ['One Pair', createHand('op', onePair(Value.TEN)), HandRank.ONE_PAIR],
  ['High Card', createHand('hc', highCard()), HandRank.HIGH_CARD],
];

// Test cases for comparing poker hands
// Every type of hand is tested against itself and agains the next best hand
// So this will cover all possible cases of poker hands and all tie cases
export const shouldCompareHands = [
  {
    description: 'Royal Flush ties with Royal Flush',
    hands: [
      createHand('rf1', royalFlush()),
      createHand('rf2', royalFlush(Suit.CLUBS)),
    ],
    expectedWinner: ['rf1', 'rf2'],
  },
  {
    description: 'Royal Flush beats Straight Flush',
    hands: [createHand('rf', royalFlush()), createHand('sf', straightFlush())],
    expectedWinner: ['rf'],
  },
  {
    description: 'Straight Flush ties with Straight Flush',
    hands: [
      createHand('sf1', straightFlush()),
      createHand('sf2', straightFlush(Suit.CLUBS)),
    ],
    expectedWinner: ['sf1', 'sf2'],
  },
  {
    description: 'Straight Flush beats better Straight Flush',
    hands: [
      createHand('sf1', straightFlush()),
      createHand('sf2', straightFlush(Suit.CLUBS, Value.FIVE)),
    ],
    expectedWinner: ['sf1'],
  },
  {
    description: 'Straight Flush beats Four of a Kind',
    hands: [createHand('sf', straightFlush()), createHand('fk', fourOfAKind())],
    expectedWinner: ['sf'],
  },
  {
    description: 'Four of a Kind ties with Four of a Kind',
    hands: [createHand('fk1', fourOfAKind()), createHand('fk2', fourOfAKind())],
    expectedWinner: ['fk1', 'fk2'],
  },
  {
    description: 'Four of a Kind beats Four of a Kind with worse kicker',
    hands: [
      createHand('fk1', fourOfAKind(Value.ACE, Value.KING)),
      createHand('fk2', fourOfAKind(Value.ACE, Value.QUEEN)),
    ],
    expectedWinner: ['fk1'],
  },
  {
    description: 'Four of a Kind beats worse Four of a Kind',
    hands: [
      createHand('fk1', fourOfAKind(Value.ACE, Value.KING)),
      createHand('fk2', fourOfAKind(Value.QUEEN, Value.KING)),
    ],
    expectedWinner: ['fk1'],
  },
  {
    description: 'Four of a Kind beats Full House',
    hands: [createHand('fk', fourOfAKind()), createHand('fh', fullHouse())],
    expectedWinner: ['fk'],
  },
  {
    description: 'Two players tie with identical Full Houses',
    hands: [createHand('fh1', fullHouse()), createHand('fh2', fullHouse())],
    expectedWinner: ['fh1', 'fh2'],
  },
  {
    description: 'Full House beats Full House with worse lead',
    hands: [
      createHand('fh1', fullHouse(Value.ACE, Value.KING)),
      createHand('fh2', fullHouse(Value.QUEEN, Value.KING)),
    ],
    expectedWinner: ['fh1'],
  },
  {
    description: 'Full House beats Full House with worse over',
    hands: [
      createHand('fh1', fullHouse(Value.ACE, Value.KING)),
      createHand('fh2', fullHouse(Value.ACE, Value.QUEEN)),
    ],
    expectedWinner: ['fh1'],
  },
  {
    description: 'Full House beats Flush',
    hands: [createHand('fh', fullHouse()), createHand('fl', flush())],
    expectedWinner: ['fh'],
  },
  {
    description: 'Flush ties with identical Flush',
    hands: [
      createHand('fl1', flush(Suit.SPADES)),
      createHand('fl2', flush(Suit.CLUBS)),
    ],
    expectedWinner: ['fl1', 'fl2'],
  },
  {
    description: 'Flush beats Flush with worse kicker',
    hands: [
      createHand('fl1', flush(Suit.SPADES, Value.ACE)),
      createHand('fl2', flush(Suit.SPADES, Value.KING)),
    ],
    expectedWinner: ['fl1'],
  },
  {
    description: 'Flush beats Straight',
    hands: [createHand('fl', flush()), createHand('st', straight())],
    expectedWinner: ['fl'],
  },
  {
    description: 'Two players tie with identical Straights',
    hands: [createHand('st1', straight()), createHand('st2', straight())],
    expectedWinner: ['st1', 'st2'],
  },
  {
    description: 'Straight beats Straight with worse high card',
    hands: [
      createHand('st1', straight(Value.KING)),
      createHand('st2', straight(Value.FIVE)),
    ],
    expectedWinner: ['st1'],
  },
  {
    description: 'Straight beats Three of a Kind',
    hands: [createHand('st', straight()), createHand('tk', threeOfAKind())],
    expectedWinner: ['st'],
  },
  {
    description: 'Two players tie with identical Three of a Kind',
    hands: [
      createHand('tk1', threeOfAKind()),
      createHand('tk2', threeOfAKind()),
    ],
    expectedWinner: ['tk1', 'tk2'],
  },
  {
    description: 'Three of a Kind beats Three of a Kind with worse card',
    hands: [
      createHand('tk1', threeOfAKind(Value.ACE)),
      createHand('tk2', threeOfAKind(Value.KING)),
    ],
    expectedWinner: ['tk1'],
  },
  {
    description: 'Three of a Kind beats Three of a Kind with worse kicker',
    hands: [
      createHand('tk1', threeOfAKind(Value.ACE, Value.KING)),
      createHand('tk2', threeOfAKind(Value.ACE, Value.QUEEN)),
    ],
    expectedWinner: ['tk1'],
  },
  {
    description: 'Three of a Kind beats Two Pair',
    hands: [createHand('tk', threeOfAKind()), createHand('tp', twoPair())],
    expectedWinner: ['tk'],
  },
  {
    description: 'Two players tie with identical Two Pair',
    hands: [createHand('tp1', twoPair()), createHand('tp2', twoPair())],
    expectedWinner: ['tp1', 'tp2'],
  },
  {
    description: 'Two Pair beats Two Pair with worse pair',
    hands: [
      createHand('tp1', twoPair(Value.ACE, Value.QUEEN)),
      createHand('tp2', twoPair(Value.KING, Value.QUEEN)),
    ],
    expectedWinner: ['tp1'],
  },
  {
    description: 'Two Pair beats Two Pair with worse kicker',
    hands: [
      createHand('tp1', twoPair(Value.ACE, Value.KING, Value.QUEEN)),
      createHand('tp2', twoPair(Value.ACE, Value.KING, Value.JACK)),
    ],
    expectedWinner: ['tp1'],
  },
  {
    description: 'Two Pair beats One Pair',
    hands: [createHand('tp', twoPair()), createHand('one', onePair())],
    expectedWinner: ['tp'],
  },
  {
    description: 'Two players tie with identical Pair',
    hands: [createHand('op1', onePair()), createHand('op2', onePair())],
    expectedWinner: ['op1', 'op2'],
  },
  {
    description: 'One Pair beats One Pair with worse pair',
    hands: [
      createHand('op1', onePair(Value.ACE)),
      createHand('op2', onePair(Value.KING)),
    ],
    expectedWinner: ['op1'],
  },
  {
    description: 'One Pair beats One Pair with worse kicker',
    hands: [
      createHand('op1', onePair(Value.ACE, Value.KING)),
      createHand('op2', onePair(Value.ACE, Value.QUEEN)),
    ],
    expectedWinner: ['op1'],
  },
  {
    description: 'One Pair beats High Card',
    hands: [createHand('tk', onePair()), createHand('tp', highCard())],
    expectedWinner: ['tk'],
  },
  {
    description: 'Two players tie with identical High Card',
    hands: [createHand('hc1', highCard()), createHand('hc2', highCard())],
    expectedWinner: ['hc1', 'hc2'],
  },
  {
    description: 'High Card beats worse High Card',
    hands: [
      createHand('hc1', highCard(Value.ACE)),
      createHand('hc2', highCard(Value.KING)),
    ],
    expectedWinner: ['hc1'],
  },
];
