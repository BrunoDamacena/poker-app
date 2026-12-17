import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Hand } from './entities/hand.entity';
import { Repository } from 'typeorm';
import { GameService } from 'src/game/game.service';
import handleDatabaseExceptions from 'src/utils/handle-database-exceptions';
import { Game } from 'src/game/entities/game.entity';
import { Card } from 'src/utils/card.enum';
import { DeckService } from 'src/deck/deck.service';

@Injectable()
export class PokerHandService {
  // Implementing only a hand of poker
  // In the future, if we have different games
  // we can abstract a HandService

  POKER_HAND_CARDS = 5;

  constructor(
    @InjectRepository(Hand)
    private readonly handRepo: Repository<Hand>,
    private gameService: GameService,
    private deckService: DeckService,
  ) {}

  async drawHand(gameId: string): Promise<Hand> {
    const game = await this.gameService.findById(gameId);
    const cards = await this.drawCardsFromGameDeck(game);
    const hand = this.handRepo.create({ game, cards });
    return this.handRepo.save(hand).catch((e) => handleDatabaseExceptions(e));
  }

  async getHands(gameId: string): Promise<[Hand[], number]> {
    await this.gameService.findById(gameId);
    const [hands, count] = await this.handRepo.findAndCount({
      where: { game: { id: gameId } },
    });
    return [hands, count];
  }

  async getHandById(gameId: string, handId: string): Promise<Hand> {
    const hand = await this.handRepo
      .findOneOrFail({
        where: { id: handId, game: { id: gameId } },
      })
      .catch((e) => handleDatabaseExceptions(e));
    return hand;
  }

  private async drawCardsFromGameDeck(game: Game): Promise<Array<Card>> {
    const cardsDrawn = await this.deckService.drawCards(
      game.deck,
      this.POKER_HAND_CARDS,
    );
    return cardsDrawn;
  }
}
