import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { HealthModule } from './health/health.module';
import { typeOrmConfig } from './typeorm.config';
import { DeckModule } from 'src/deck/deck.module';
import { GameModule } from 'src/game/game.module';
import { PokerHandModule } from 'src/poker-hand/poker-hand.module';

@Module({
  imports: [
    TypeOrmModule.forRoot(typeOrmConfig),
    HealthModule,
    DeckModule,
    GameModule,
    PokerHandModule,
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
