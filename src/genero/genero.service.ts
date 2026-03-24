import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateGeneroDto } from './dto/create-genero.dto';

@Injectable()
export class GeneroService {
  // Injeta o PrismaService para manipular o banco de dados
  constructor(private readonly prisma: PrismaService) {}

  async create(createGeneroDto: CreateGeneroDto) {
    // Verifica se já existe um gênero com o mesmo nome para evitar repetição (já que é unique no prisma)
    const existente = await this.prisma.genero.findUnique({
      where: { nome: createGeneroDto.nome },
    });
    
    if (existente) {
      throw new ConflictException('Já existe um gênero com esse nome.');
    }

    // Cria e retorna o novo gênero
    return this.prisma.genero.create({
      data: createGeneroDto,
    });
  }

  async findAll() {
    // Retorna todos os gêneros cadastrados
    return this.prisma.genero.findMany();
  }

  async findOne(id: number) {
    const genero = await this.prisma.genero.findUnique({ where: { id } });
    if (!genero) throw new NotFoundException('Gênero não encontrado');
    return genero;
  }
}
