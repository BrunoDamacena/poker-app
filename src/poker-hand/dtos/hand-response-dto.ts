import { ApiProperty } from '@nestjs/swagger';
import { Hand } from '../entities/hand.entity';
import { Card } from 'src/utils/card.enum';
import { CardsDto } from './cards-dto';

export class HandResponseDto {
  @ApiProperty({
    format: 'uuid',
    description: 'Unique identifier for the hand',
    example: '123e4567-e89b-12d3-a456-42661417400',
  })
  id: string;

  @ApiProperty({
    type: () => CardsDto,
    isArray: true,
    description: 'The cards in the hand',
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

  constructor(hand: Hand) {
    this.id = hand.id;
    this.cards = hand.cards;
  }
}
