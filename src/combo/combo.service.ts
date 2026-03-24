import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateComboDto } from './dto/create-combo.dto';

@Injectable()
export class ComboService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createComboDto: CreateComboDto) {
    return this.prisma.combo.create({
      data: createComboDto,
    });
  }

  async findAll() {
    return this.prisma.combo.findMany();
  }

  async findOne(id: number) {
    const combo = await this.prisma.combo.findUnique({ where: { id } });
    if (!combo) throw new NotFoundException('Combo não encontrado no sistema.');
    return combo;
  }
}
