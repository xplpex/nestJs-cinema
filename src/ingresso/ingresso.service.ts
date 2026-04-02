import { Injectable, ConflictException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateIngressoDto } from './dto/create-ingresso.dto';

@Injectable()
export class IngressoService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createIngressoDto: CreateIngressoDto) {
    const sessao = await this.prisma.sessao.findUnique({
      where: { id: createIngressoDto.sessaoId },
      include: { sala: true }
    });

    if (!sessao) throw new NotFoundException('Sessão informada não existe.');
    const ingressosVendidos = await this.prisma.ingresso.count({
      where: { sessaoId: sessao.id }
    });

    if (ingressosVendidos >= sessao.sala.capacidade) {
      throw new ConflictException(`Capacidade esgotada. A sala tem limite de ${sessao.sala.capacidade} lugares.`);
    }

    return this.prisma.ingresso.create({
      data: createIngressoDto,
      include: { sessao: true }
    });
  }

  async findAll() {
    return this.prisma.ingresso.findMany({
      include: { sessao: { include: { filme: true } } }
    });
  }

  async findOne(id: number) {
    const ingresso = await this.prisma.ingresso.findUnique({
      where: { id },
      include: { sessao: true }
    });

    if (!ingresso) throw new NotFoundException('Ingresso não encontrado.');
    return ingresso;
  }
}
