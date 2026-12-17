import { Test, TestingModule } from '@nestjs/testing';
import { GameController } from './game.controller';
import { GameService } from './game.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Game } from './entities/game.entity';
import { DeckService } from 'src/deck/deck.service';
import { Deck } from 'src/deck/entities/deck.entity';

describe('GameController', () => {
  let controller: GameController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [GameController],
      providers: [
        GameService,
        DeckService,
        {
          provide: getRepositoryToken(Game),
          useValue: {},
        },
        {
          provide: getRepositoryToken(Deck),
          useValue: {},
        },
      ],
    }).compile();

    controller = module.get<GameController>(GameController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
