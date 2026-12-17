import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { Deck } from 'src/deck/entities/deck.entity';
import { Game } from 'src/game/entities/game.entity';
import { Hand } from 'src/poker-hand/entities/hand.entity';

const DEFAULT_POSTGRES_PORT = 5432;

export const typeOrmConfig: TypeOrmModuleOptions = {
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: +(process.env.DB_PORT || DEFAULT_POSTGRES_PORT),
  username: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'pokerapppassword',
  database: process.env.DB_NAME || 'poker_app',
  entities: [Deck, Game, Hand],
  synchronize: process.env.NODE_ENV !== 'prod',
};
