import { Card } from 'src/utils/card.enum';
import {
  Column,
  CreateDateColumn,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Game } from '../../game/entities/game.entity';

@Entity()
export class Hand {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @ManyToOne(() => Game, (game) => game.hands, { onDelete: 'CASCADE' })
  game: Game;

  @Column({ type: 'jsonb', default: () => "'[]'" })
  cards: Card[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
