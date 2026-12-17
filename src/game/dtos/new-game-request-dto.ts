import { ApiProperty } from '@nestjs/swagger';
import { IsUUID } from 'class-validator';

export class NewGameRequestDto {
  @IsUUID()
  @ApiProperty({
    format: 'uuid',
    description: 'Unique identifier for the deck',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  deck_id: string;
}
