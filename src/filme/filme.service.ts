import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateFilmeDto } from './dto/create-filme.dto';

@Injectable()
export class FilmeService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createFilmeDto: CreateFilmeDto) {
    const genero = await this.prisma.genero.findUnique({
      where: { id: createFilmeDto.generoId },
    });

    if (!genero) {
      throw new NotFoundException('Gênero informado não existe.');
    }

    return this.prisma.filme.create({
      data: createFilmeDto,
      include: {
        genero: true,
      },
    });
  }

  async findAll() {
    return this.prisma.filme.findMany({
      include: { genero: true },
    });
  }

  async findOne(id: number) {
    const filme = await this.prisma.filme.findUnique({ 
      where: { id },
      include: { genero: true }
    });
    
    if (!filme) throw new NotFoundException('Filme não encontrado');
    return filme;
  }
}
