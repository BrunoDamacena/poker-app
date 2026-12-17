import {
  Column,
  CreateDateColumn,
  Entity,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Card } from '../../utils/card.enum';
import { Game } from 'src/game/entities/game.entity';

@Entity()
export class Deck {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column({ type: 'jsonb', default: () => "'[]'" })
  cards: Card[];

  @OneToOne(() => Game, (game) => game.deck)
  game: Game;

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
