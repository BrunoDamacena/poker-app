import { Test, TestingModule } from '@nestjs/testing';
import { DeckController } from './deck.controller';
import { DeckService } from './deck.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Deck } from './entities/deck.entity';

describe('DeckController', () => {
  let controller: DeckController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [DeckController],
      providers: [
        DeckService,
        {
          provide: getRepositoryToken(Deck),
          useValue: {},
        },
      ],
    }).compile();

    controller = module.get<DeckController>(DeckController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });
});
