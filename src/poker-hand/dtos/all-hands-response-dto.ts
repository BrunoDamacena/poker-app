import { ApiProperty } from '@nestjs/swagger';
import { Hand } from '../entities/hand.entity';
import { HandResponseDto } from './hand-response-dto';

export class AllHandsResponseDto {
  @ApiProperty({
    type: () => HandResponseDto,
    isArray: true,
    description: 'List of hands in the game',
    example: [
      {
        id: '123e4567-e89b-12d3-a456-42661417400',
        cards: [
          { suit: 'Hearts', value: '10' },
          { suit: 'Hearts', value: 'J' },
          { suit: 'Hearts', value: 'Q' },
          { suit: 'Hearts', value: 'K' },
          { suit: 'Hearts', value: 'A' },
        ],
      },
      {
        id: '123e4567-e89b-12d3-a456-42661417401',
        cards: [
          { suit: 'Diamonds', value: '2' },
          { suit: 'Diamonds', value: '3' },
          { suit: 'Diamonds', value: '4' },
          { suit: 'Diamonds', value: '5' },
          { suit: 'Diamonds', value: '6' },
        ],
      },
    ],
  })
  hands: HandResponseDto[];

  @ApiProperty({
    type: Number,
    description: 'Total number of hands in the game',
    example: 2,
    default: 0,
  })
  amount: number;

  constructor(hands: Hand[], count: number) {
    this.hands = hands.map((hand) => new HandResponseDto(hand));
    this.amount = count;
  }
}
