import { ApiProperty } from '@nestjs/swagger';
import { Game } from '../entities/game.entity';

export class GameResponseDto {
  @ApiProperty({
    format: 'uuid',
  })
  id: string;

  @ApiProperty({
    format: 'uuid',
  })
  deck_id: string;

  @ApiProperty({
    type: [String],
    format: 'uuid',
  })
  hands: string[];

  @ApiProperty()
  created_at: Date;

  constructor(game: Game) {
    this.id = game.id;
    this.deck_id = game.deck?.id || '';
    this.hands = game.hands.map((hand) => hand.id);
    this.created_at = game.createdAt;
  }
}
