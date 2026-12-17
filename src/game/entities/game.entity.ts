import { Deck } from 'src/deck/entities/deck.entity';
import {
  CreateDateColumn,
  Entity,
  JoinColumn,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
  Unique,
} from 'typeorm';
import { Hand } from '../../poker-hand/entities/hand.entity';

@Entity()
@Unique(['deck'])
export class Game {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @OneToOne(() => Deck)
  @JoinColumn()
  deck: Deck;

  @OneToMany(() => Hand, (hand) => hand.game, { cascade: true })
  hands: Hand[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt: Date;
}
