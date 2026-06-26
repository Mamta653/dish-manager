import { Test, TestingModule } from '@nestjs/testing';
import { DishesGateway } from './dishes.gateway';

describe('DishesGateway', () => {
  let gateway: DishesGateway;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [DishesGateway],
    }).compile();

    gateway = module.get<DishesGateway>(DishesGateway);
  });

  it('should be defined', () => {
    expect(gateway).toBeDefined();
  });
});
