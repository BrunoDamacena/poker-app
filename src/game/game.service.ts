import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DeckService } from 'src/deck/deck.service';
import { Game } from './entities/game.entity';
import { Repository } from 'typeorm';
import handleDatabaseExceptions from 'src/utils/handle-database-exceptions';

@Injectable()
export class GameService {
  constructor(
    @InjectRepository(Game)
    private readonly gameRepo: Repository<Game>,
    private deckService: DeckService,
  ) {}

  async findById(gameId: string): Promise<Game> {
    const game = await this.gameRepo
      .findOneOrFail({ where: { id: gameId }, relations: ['deck', 'hands'] })
      .catch((e) => handleDatabaseExceptions(e));
    return game;
  }

  async newGame(deckId: string): Promise<Game> {
    const deck = await this.deckService.findById(deckId);
    const game = this.gameRepo.create({ deck });
    return this.gameRepo.save(game).catch((e) => handleDatabaseExceptions(e));
  }
}
