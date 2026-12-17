import { ApiProperty } from '@nestjs/swagger';
import { Deck } from '../entities/deck.entity';

export class CreateDeckResponseDto {
  @ApiProperty({
    format: 'uuid',
    description: 'Unique identifier for the deck',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  id: string;

  constructor(deck: Deck) {
    this.id = deck.id;
  }
}
