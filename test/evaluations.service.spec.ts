import { Test, TestingModule } from '@nestjs/testing';
import { EvaluationsService } from '../src/evaluations/evaluations.service';
import { PrismaService } from '../src/prisma/prisma.service';

const mockPrisma = {
  evaluation: {
    create: jest.fn().mockResolvedValue({ id: '1', title: 't' }),
    findMany: jest.fn().mockResolvedValue([{ id: '1', title: 't' }]),
    count: jest.fn().mockResolvedValue(1),
    findUnique: jest.fn().mockResolvedValue({ id: '1', title: 't' }),
    update: jest.fn().mockResolvedValue({ id: '1', title: 'updated' }),
    delete: jest.fn().mockResolvedValue({ id: '1' }),
  },
};

describe('EvaluationsService', () => {
  let service: EvaluationsService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        EvaluationsService,
        { provide: PrismaService, useValue: mockPrisma },
      ],
    }).compile();

    service = module.get<EvaluationsService>(EvaluationsService);
  });

  it('create', async () => {
    const res = await service.create({ title: 't' } as any, 'owner');
    expect(res).toEqual({ id: '1', title: 't' });
  });

  it('findAll', async () => {
    const res = await service.findAll(1,10);
    expect(res.items.length).toBeGreaterThan(0);
    expect(res.total).toBe(1);
  });

  it('findOne', async () => {
    const res = await service.findOne('1');
    expect(res.id).toBe('1');
  });

  it('update', async () => {
    const res = await service.update('1', { title: 'updated' } as any);
    expect(res.title).toBe('updated');
  });

  it('remove', async () => {
    const res = await service.remove('1');
    expect(res.id).toBe('1');
  });
});
