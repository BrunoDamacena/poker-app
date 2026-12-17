import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsBoolean, IsOptional } from 'class-validator';

// Query strings arrive as text, and the string "false" is truthy.
const BOOLEANS: Record<string, boolean> = {
  true: true,
  false: false,
  '1': true,
  '0': false,
};

export class CreateDeckDto {
  @IsOptional()
  @Transform(({ value }) => BOOLEANS[value as string] ?? (value as unknown))
  @IsBoolean()
  @ApiPropertyOptional({
    description: 'Defines if the deck will be created shuffled',
    default: false,
  })
  shuffled?: boolean;
}
