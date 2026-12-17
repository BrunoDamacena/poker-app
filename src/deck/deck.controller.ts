import {
  Controller,
  Get,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
  Query,
} from '@nestjs/common';
import { CreateDeckDto } from './dtos/create-deck-request-dto';
import { DeckService } from './deck.service';
import {
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { DeckResponseDto } from './dtos/deck-response-dto';
import { CreateDeckResponseDto } from './dtos/create-deck-response-dto';
import { NOT_FOUND_MESSAGE } from 'src/utils/error-messages';

@ApiTags('Deck Controller')
@Controller('decks')
export class DeckController {
  constructor(private deckService: DeckService) {}

  @ApiCreatedResponse({
    description: 'Deck successfully created',
    type: CreateDeckResponseDto,
  })
  @Post()
  async createDeck(
    @Query() query: CreateDeckDto,
  ): Promise<CreateDeckResponseDto> {
    const shuffled = query.shuffled ?? false;
    const deck = await this.deckService.createDeck(shuffled);

    return new CreateDeckResponseDto(deck);
  }

  @ApiParam({
    name: 'deckId',
    type: 'string',
    format: 'uuid',
    description: 'UUID of the deck',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiOkResponse({
    description: 'Deck successfully retrieved',
    type: DeckResponseDto,
  })
  @ApiNotFoundResponse({ description: NOT_FOUND_MESSAGE })
  @Get(':deckId')
  async getDeckById(
    @Param('deckId', ParseUUIDPipe) deckId: string,
  ): Promise<DeckResponseDto> {
    const deck = await this.deckService.findById(deckId);
    return new DeckResponseDto(deck);
  }

  @ApiParam({
    name: 'deckId',
    type: 'string',
    format: 'uuid',
    description: 'UUID of the deck',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @ApiOkResponse({
    description: 'Deck successfully shuffled',
    type: DeckResponseDto,
  })
  @ApiNotFoundResponse({ description: NOT_FOUND_MESSAGE })
  @Patch(':deckId/shuffle')
  async shuffleExistingDeck(
    @Param('deckId', ParseUUIDPipe) deckId: string,
  ): Promise<DeckResponseDto> {
    const shuffledDeck = await this.deckService.shuffleDeckById(deckId);
    return new DeckResponseDto(shuffledDeck);
  }
}
