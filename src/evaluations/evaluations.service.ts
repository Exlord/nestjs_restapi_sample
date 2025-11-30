import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateEvaluationDto } from './dto/create-evaluation.dto';
import { UpdateEvaluationDto } from './dto/update-evaluation.dto';

@Injectable()
export class EvaluationsService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateEvaluationDto, ownerId?: string) {
    return this.prisma.evaluation.create({
      data: {
        title: dto.title,
        notes: dto.notes,
        ownerId,
      },
    });
  }

  async findAll(page = 1, limit = 10) {
    const take = Math.min(limit, 100);
    const skip = (page - 1) * take;
    const [items, total] = await Promise.all([
      this.prisma.evaluation.findMany({
        skip,
        take,
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.evaluation.count(),
    ]);
    return { items, total, page, limit: take };
  }

  async findOne(id: string) {
    const item = await this.prisma.evaluation.findUnique({ where: { id } });
    if (!item) throw new NotFoundException('Evaluation not found');
    return item;
  }

  async update(id: string, dto: UpdateEvaluationDto) {
    await this.findOne(id);
    return this.prisma.evaluation.update({ where: { id }, data: dto });
  }

  async remove(id: string) {
    const item = await this.findOne(id);
    return this.prisma.evaluation.delete({ where: { id } });
  }
}
