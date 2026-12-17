import { ApiProperty } from '@nestjs/swagger';
import { Card, Suit, Value } from 'src/utils/card.enum';

export class CardsDto {
  @ApiProperty({
    enum: Suit,
    enumName: 'Suit',
    type: 'string',
    description: 'Suit of the card',
    example: Suit.SPADES,
  })
  suit: Suit;
  @ApiProperty({
    enum: Value,
    enumName: 'Value',
    type: 'string',
    description: 'Value of the card',
    example: Value.ACE,
  })
  value: Value;

  constructor(card: Card) {
    this.suit = card.suit;
    this.value = card.value;
  }
}
