import { Controller, Get, Param, ParseUUIDPipe, Post } from '@nestjs/common';
import { PokerHandService } from './poker-hand.service';
import {
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiParam,
  ApiTags,
  ApiUnprocessableEntityResponse,
} from '@nestjs/swagger';
import { HandResponseDto } from './dtos/hand-response-dto';
import {
  DRAW_ERROR_MESSAGE,
  NOT_FOUND_MESSAGE,
} from 'src/utils/error-messages';
import { AllHandsResponseDto } from './dtos/all-hands-response-dto';

@ApiTags('Poker Hand Controller')
@Controller('games/:gameId/hands')
export class PokerHandController {
  constructor(private pokerHandService: PokerHandService) {}

  @ApiCreatedResponse({
    description: 'Hand successfully drawn from deck in the game',
    type: HandResponseDto,
  })
  @ApiUnprocessableEntityResponse({
    description: DRAW_ERROR_MESSAGE,
  })
  @ApiNotFoundResponse({ description: NOT_FOUND_MESSAGE })
  @Post()
  async drawHand(
    @Param('gameId', ParseUUIDPipe) gameId: string,
  ): Promise<HandResponseDto> {
    const hand = await this.pokerHandService.drawHand(gameId);
    return new HandResponseDto(hand);
  }

  @ApiOkResponse({
    description:
      'Show all hands from the game, and the amount of hands there is',
    type: AllHandsResponseDto,
  })
  @ApiNotFoundResponse({ description: NOT_FOUND_MESSAGE })
  @Get()
  async getAllHands(
    @Param('gameId', ParseUUIDPipe) gameId: string,
  ): Promise<AllHandsResponseDto> {
    const [hands, count] = await this.pokerHandService.getHands(gameId);
    return new AllHandsResponseDto(hands, count);
  }

  @ApiParam({
    name: 'gameId',
    type: 'string',
    format: 'uuid',
    description: 'UUID of the game',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiParam({
    name: 'handId',
    type: 'string',
    format: 'uuid',
    description: 'UUID of the hand',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiOkResponse({
    description: 'Hand successfully retrieved',
    type: HandResponseDto,
  })
  @ApiNotFoundResponse({ description: NOT_FOUND_MESSAGE })
  @Get(':handId')
  async getHandById(
    @Param('gameId', ParseUUIDPipe) gameId: string,
    @Param('handId', ParseUUIDPipe) handId: string,
  ) {
    const hand = await this.pokerHandService.getHandById(gameId, handId);
    return new HandResponseDto(hand);
  }
}
