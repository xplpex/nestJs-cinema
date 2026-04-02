import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSalaDto } from './dto/create-sala.dto';

@Injectable()
export class SalaService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createSalaDto: CreateSalaDto) {
    const salaExistente = await this.prisma.sala.findUnique({
      where: { numero: createSalaDto.numero },
    });

    if (salaExistente) {
      throw new ConflictException(`A Sala número ${createSalaDto.numero} já existe.`);
    }

    return this.prisma.sala.create({
      data: createSalaDto,
    });
  }

  async findAll() {
    return this.prisma.sala.findMany();
  }

  async findOne(id: number) {
    const salaBuscada = await this.prisma.sala.findUnique({ where: { id } });
    if (!salaBuscada) throw new NotFoundException('Sala não encontrada.');
    return salaBuscada;
  }
}
