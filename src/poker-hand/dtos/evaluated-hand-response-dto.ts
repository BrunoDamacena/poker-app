import { ApiProperty } from '@nestjs/swagger';
import { Card } from 'src/utils/card.enum';
import { CardsDto } from './cards-dto';
import { EvaluatedHand } from 'src/utils/ruleset/poker/evaluated-hand-interface';

export class EvaluatedHandResponseDto {
  @ApiProperty({
    format: 'uuid',
    description: 'Unique identifier for the evaluated hand',
    example: '123e4567-e89b-12d3-a456-42661417400',
  })
  id: string;

  @ApiProperty({
    type: 'string',
    description: 'The rank of the hand, e.g., "Royal Flush", "Straight", etc.',
    example: 'Straight Flush',
  })
  rank: string;

  @ApiProperty({
    type: () => CardsDto,
    isArray: true,
    description: 'The cards in the evaluated hand',
    example: [
      {
        suit: 'Hearts',
        value: '10',
      },
      {
        suit: 'Hearts',
        value: 'J',
      },
      {
        suit: 'Hearts',
        value: 'Q',
      },
      { suit: 'Hearts', value: 'K' },
      { suit: 'Hearts', value: 'A' },
    ],
  })
  cards: Card[];

  constructor(hand: EvaluatedHand) {
    this.id = hand.id;
    this.rank = hand.rank;
    this.cards = hand.cards;
  }
}
