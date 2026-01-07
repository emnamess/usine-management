import { Test, TestingModule } from '@nestjs/testing';
import { UsineService } from './usine.service';

describe('UsineService', () => {
  let service: UsineService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [UsineService],
    }).compile();

    service = module.get<UsineService>(UsineService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });
});
