import { Injectable, UnprocessableEntityException } from '@nestjs/common';
import { Game } from 'src/game/entities/game.entity';
import { GameService } from 'src/game/game.service';
import { EVALUATE_ERROR_MESSAGE } from 'src/utils/error-messages';
import { sortHandsByStrenght } from 'src/utils/ruleset/poker/evaluate';
import { EvaluatedHand } from 'src/utils/ruleset/poker/evaluated-hand-interface';

@Injectable()
export class PokerHandEvaluationService {
  constructor(private gameService: GameService) {}

  MIN_HANDS = 2;

  private validate(game: Game) {
    if (game.hands.length < this.MIN_HANDS) {
      throw new UnprocessableEntityException(EVALUATE_ERROR_MESSAGE);
    }
  }

  async evaluate(gameId: string): Promise<{
    hands: Partial<EvaluatedHand>[];
    winners: string[];
  }> {
    const game = await this.gameService.findById(gameId);
    this.validate(game);
    const handsEvaluations = sortHandsByStrenght(game.hands);
    const response = {
      hands: [] as Partial<EvaluatedHand>[],
      winners: [] as string[],
    };
    for (const { id, rank, cards } of handsEvaluations[0]) {
      response.hands.push({ id, rank, cards });
    }
    response.winners = handsEvaluations[1];
    return response;
  }
}
