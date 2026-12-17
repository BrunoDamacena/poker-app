import { Test, TestingModule } from '@nestjs/testing';
import { PokerHandController } from './poker-hand.controller';
import { PokerHandEvaluationController } from './poker-hand-evaluation.controller';
import { PokerHandService } from './poker-hand.service';
import { PokerHandEvaluationService } from './poker-hand-evaluation.service';
import { GameService } from 'src/game/game.service';
import { DeckService } from 'src/deck/deck.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Hand } from './entities/hand.entity';
import { Game } from 'src/game/entities/game.entity';
import { Deck } from 'src/deck/entities/deck.entity';

describe('PokerHandController', () => {
  let controller: PokerHandController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PokerHandController, PokerHandEvaluationController],
      providers: [
        PokerHandService,
        PokerHandEvaluationService,
        GameService,
        DeckService,
        {
          provide: getRepositoryToken(Hand),
          useValue: {},
        },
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

    controller = module.get<PokerHandController>(PokerHandController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
