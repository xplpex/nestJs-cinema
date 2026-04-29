import {
  Injectable,
  ConflictException,
  NotFoundException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateSessaoDto } from './dto/create-sessao.dto';

@Injectable()
export class SessaoService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createSessaoDto: CreateSessaoDto) {
    const filme = await this.prisma.filme.findUnique({
      where: { id: createSessaoDto.filmeId },
    });
    if (!filme) throw new NotFoundException('Filme não existe');

    const sala = await this.prisma.sala.findUnique({
      where: { id: createSessaoDto.salaId },
    });
    if (!sala) throw new NotFoundException('Sala não existe');

    const novoInicio = new Date(createSessaoDto.dataHorario);

    const novoFim = new Date(novoInicio.getTime() + filme.duracao * 60000);

    const sessoesExistentes = await this.prisma.sessao.findMany({
      where: { salaId: sala.id },
      include: { filme: true },
    });

    for (const sessao of sessoesExistentes) {
      const inicioExistente = new Date(sessao.dataHorario);
      const fimExistente = new Date(
        inicioExistente.getTime() + sessao.filme.duracao * 60000,
      );

      if (novoInicio < fimExistente && novoFim > inicioExistente) {
        throw new ConflictException(
          'Horário sobrepõe com outra sessão já cadastrada nesta sala.',
        );
      }
    }

    return this.prisma.sessao.create({
      data: createSessaoDto,
      include: {
        filme: true,
        sala: true,
      },
    });
  }

  async findAll() {
    return this.prisma.sessao.findMany({
      include: {
        filme: { include: { genero: true } },
        sala: true,
      },
    });
  }

  async findOne(id: number) {
    const sessao = await this.prisma.sessao.findUnique({
      where: { id },
      include: { filme: true, sala: true },
    });
    if (!sessao) throw new NotFoundException('Sessão não encontrada');
    return sessao;
  }
}
