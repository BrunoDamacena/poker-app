import { ApiPropertyOptional } from '@nestjs/swagger';
import { IsBooleanString, IsOptional } from 'class-validator';

export class CreateDeckDto {
  @IsOptional()
  @IsBooleanString()
  @ApiPropertyOptional({
    description: 'Defines if the deck will be created shuffled',
    default: false,
  })
  shuffled?: boolean;
}
