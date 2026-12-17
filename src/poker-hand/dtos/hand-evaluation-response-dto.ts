import { ApiProperty } from '@nestjs/swagger';
import { EvaluatedHand } from 'src/utils/ruleset/poker/evaluated-hand-interface';
import { HandResponseDto } from './hand-response-dto';

export class HandEvaluationResponseDto {
  @ApiProperty({
    type: [HandResponseDto],
    description: 'List of evaluated hands with their ranks and cards',
    example: [
      {
        id: '123e4567-e89b-12d3-a456-42661417400',
        rank: 'Straight Flush',
        cards: [
          { suit: 'hearts', value: '10' },
          { suit: 'hearts', value: 'J' },
          { suit: 'hearts', value: 'Q' },
          { suit: 'hearts', value: 'K' },
          { suit: 'hearts', value: 'A' },
        ],
      },
      {
        id: '123e4567-e89b-12d3-a456-42661417401',
        rank: 'Full House',
        cards: [
          { suit: 'diamonds', value: 'A' },
          { suit: 'clubs', value: 'A' },
          { suit: 'spades', value: 'A' },
          { suit: 'clubs', value: 'K' },
          { suit: 'diamonds', value: 'K' },
        ],
      },
    ],
  })
  hands: HandResponseDto[];

  @ApiProperty({
    type: [String],
    format: 'uuid',
    description: 'List of IDs of the winning hands',
    example: [
      '123e4567-e89b-12d3-a456-42661417400',
    ],
  })
  winners: string[];

  constructor(hands: Partial<EvaluatedHand>[], winners: string[]) {
    this.hands = hands.map(
      (hand) =>
        ({
          id: hand.id,
          rank: hand.rank,
          cards: hand.cards,
        }) as HandResponseDto,
    );
    this.winners = winners;
  }
}
