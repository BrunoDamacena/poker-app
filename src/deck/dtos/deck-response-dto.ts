import { ApiProperty } from '@nestjs/swagger';
import { Deck } from '../entities/deck.entity';
import { IsOptional } from 'class-validator';

export class DeckResponseDto {
  @ApiProperty({
    format: 'uuid',
    description: 'Unique identifier for the deck',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  id: string;

  @ApiProperty({
    format: 'uuid',
    description: 'Unique identifier for the game associated with the deck',
    example: '123e4567-e89b-12d3-a456-426614174001',
    required: false,
    nullable: true,
    type: 'string',
    default: null,
  })
  @IsOptional()
  game_id: string | null;

  @ApiProperty({
    type: 'number',
    description: 'Number of remaining cards in the deck',
    example: 52,
    default: 52,
    minimum: 0,
    maximum: 52,
  })
  remaining_cards: number;

  constructor(deck: Deck) {
    this.id = deck.id;
    this.game_id = deck.game?.id || null;
    this.remaining_cards = deck.cards.length;
  }
}
