import { Module } from '@nestjs/common';
import { GameController } from './game.controller';
import { GameService } from './game.service';
import { DeckService } from 'src/deck/deck.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Deck } from 'src/deck/entities/deck.entity';
import { Game } from './entities/game.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Deck, Game])],
  controllers: [GameController],
  providers: [GameService, DeckService],
})
export class GameModule {}
