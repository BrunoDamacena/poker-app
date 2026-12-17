import { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { Deck } from 'src/deck/entities/deck.entity';
import { Game } from 'src/game/entities/game.entity';
import { Hand } from 'src/poker-hand/entities/hand.entity';
import { InitialSchema1797548335806 } from 'src/migrations/1797548335806-initial-schema';

const DEFAULT_POSTGRES_PORT = 5432;

// Secrets have no default: failing at startup beats running with a known password.
if (!process.env.DB_PASSWORD) {
  throw new Error('DB_PASSWORD is not set (see .env.example)');
}

export const typeOrmConfig: TypeOrmModuleOptions = {
  type: 'postgres',
  host: process.env.DB_HOST || 'localhost',
  port: +(process.env.DB_PORT || DEFAULT_POSTGRES_PORT),
  username: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME || 'poker_app',
  entities: [Deck, Game, Hand],
  // The schema only changes through migrations, applied when the app starts.
  migrations: [InitialSchema1797548335806],
  migrationsRun: true,
  synchronize: false,
};
