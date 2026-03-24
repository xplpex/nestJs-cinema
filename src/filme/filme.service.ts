import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateFilmeDto } from './dto/create-filme.dto';

@Injectable()
export class FilmeService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createFilmeDto: CreateFilmeDto) {
    // É importante conferir se o gênero atrelado ao filme existe.
    // O banco já emitiria erro caso não existisse (foreign key constraint failure), 
    // mas testar antes permite retornar uma mensagem mais amigável.
    const genero = await this.prisma.genero.findUnique({
      where: { id: createFilmeDto.generoId },
    });

    if (!genero) {
      throw new NotFoundException('Gênero informado não existe.');
    }

    return this.prisma.filme.create({
      data: createFilmeDto,
      include: {
        // Inclui os dados do gênero populados na resposta (Join)
        genero: true,
      },
    });
  }

  async findAll() {
    return this.prisma.filme.findMany({
      include: { genero: true }, // Popula a tabela Genero nas respostas em vez de apenas o ID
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
