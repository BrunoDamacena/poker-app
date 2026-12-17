import { Controller, Get, Param, ParseUUIDPipe } from '@nestjs/common';
import { PokerHandEvaluationService } from './poker-hand-evaluation.service';
import {
  ApiOkResponse,
  ApiTags,
  ApiUnprocessableEntityResponse,
} from '@nestjs/swagger';
import { HandEvaluationResponseDto } from './dtos/hand-evaluation-response-dto';
import { EVALUATE_ERROR_MESSAGE } from 'src/utils/error-messages';

@ApiTags('Poker Hand Evaluation Controller')
@Controller('games/:gameId/evaluation')
export class PokerHandEvaluationController {
  constructor(private evaluationService: PokerHandEvaluationService) {}

  @ApiOkResponse({
    description: '',
    type: HandEvaluationResponseDto,
  })
  @ApiUnprocessableEntityResponse({
    description: EVALUATE_ERROR_MESSAGE,
  })
  @Get()
  async evaluateGameHands(
    @Param('gameId', ParseUUIDPipe) gameId: string,
  ): Promise<HandEvaluationResponseDto> {
    const { hands, winners } = await this.evaluationService.evaluate(gameId);
    return new HandEvaluationResponseDto(hands, winners);
  }
}
