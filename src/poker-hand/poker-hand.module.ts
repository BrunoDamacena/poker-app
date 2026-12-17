import { Module } from '@nestjs/common';
import { PokerHandController } from './poker-hand.controller';
import { PokerHandService } from './poker-hand.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Hand } from './entities/hand.entity';
import { GameService } from 'src/game/game.service';
import { DeckService } from 'src/deck/deck.service';
import { Game } from 'src/game/entities/game.entity';
import { Deck } from 'src/deck/entities/deck.entity';
import { PokerHandEvaluationService } from './poker-hand-evaluation.service';
import { PokerHandEvaluationController } from './poker-hand-evaluation.controller';

@Module({
  imports: [TypeOrmModule.forFeature([Hand, Game, Deck])],
  controllers: [PokerHandController, PokerHandEvaluationController],
  providers: [
    PokerHandService,
    PokerHandEvaluationService,
    GameService,
    DeckService,
  ],
})
export class PokerHandModule {}
