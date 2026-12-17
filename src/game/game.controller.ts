import {
  Body,
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Post,
} from '@nestjs/common';
import { GameService } from './game.service';
import { NewGameRequestDto } from './dtos/new-game-request-dto';
import {
  ApiConflictResponse,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { CreateGameResponseDto } from './dtos/create-game-response-dto';
import { CONFLICT_MESSAGE, NOT_FOUND_MESSAGE } from 'src/utils/error-messages';
import { GameResponseDto } from './dtos/game-response-dto';

@ApiTags('Game Controller')
@Controller('games')
export class GameController {
  constructor(private gameService: GameService) {}

  @ApiCreatedResponse({
    description: 'Game successfully created',
    type: CreateGameResponseDto,
  })
  @ApiConflictResponse({
    description: CONFLICT_MESSAGE,
  })
  @Post()
  async newGame(
    @Body() body: NewGameRequestDto,
  ): Promise<CreateGameResponseDto> {
    const game = await this.gameService.newGame(body.deck_id);
    return new CreateGameResponseDto(game);
  }

  @ApiParam({
    name: 'gameId',
    type: 'string',
    format: 'uuid',
    description: 'UUID of the game',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiOkResponse({
    description: 'Deck successfully retrieved',
    type: GameResponseDto,
  })
  @ApiNotFoundResponse({ description: NOT_FOUND_MESSAGE })
  @Get(':gameId')
  async getGameById(
    @Param('gameId', ParseUUIDPipe) gameId: string,
  ): Promise<GameResponseDto> {
    const game = await this.gameService.findById(gameId);
    return new GameResponseDto(game);
  }
}
