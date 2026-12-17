import { ApiProperty } from '@nestjs/swagger';
import { Game } from '../entities/game.entity';

export class CreateGameResponseDto {
  @ApiProperty({
    format: 'uuid',
    description: 'Unique identifier for the game',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  id: string;

  constructor(game: Game) {
    this.id = game.id;
  }
}
