import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateGeneroDto } from './dto/create-genero.dto';

@Injectable()
export class GeneroService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createGeneroDto: CreateGeneroDto) {
    const existente = await this.prisma.genero.findUnique({
      where: { nome: createGeneroDto.nome },
    });
    
    if (existente) {
      throw new ConflictException('Já existe um gênero com esse nome.');
    }
    return this.prisma.genero.create({
      data: createGeneroDto,
    });
  }

  async findAll() {
    return this.prisma.genero.findMany();
  }

  async findOne(id: number) {
    const genero = await this.prisma.genero.findUnique({ where: { id } });
    if (!genero) throw new NotFoundException('Gênero não encontrado');
    return genero;
  }
}
