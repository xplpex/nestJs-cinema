import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePedidoDto } from './dto/create-pedido.dto';

@Injectable()
export class PedidoService {
  constructor(private readonly prisma: PrismaService) { }

  async create(createPedidoDto: CreatePedidoDto) {
    const ingressosIds = createPedidoDto.ingressosIds || [];
    const combosIds = createPedidoDto.combosIds || [];

    const ingressos = await this.prisma.ingresso.findMany({
      where: { id: { in: ingressosIds } },
    });

    const combosIdsUnicos = [...new Set(combosIds)];
    const combos = await this.prisma.combo.findMany({
      where: { id: { in: combosIdsUnicos } },
    });

    if (ingressosIds.length > 0 && ingressos.length !== ingressosIds.length) {
      throw new NotFoundException(
        'Algum Ingresso listado não foi encontrado no banco.',
      );
    }
    if (combosIds.length > 0 && combos.length !== combosIdsUnicos.length) {
      throw new NotFoundException(
        'Algum Combo listado não foi encontrado no banco.',
      );
    }

    let valorCalculado = 0;

    for (const ingresso of ingressos) {
      valorCalculado += ingresso.valorPago;
    }

    const comboMap = new Map(combos.map((c) => [c.id, c]));
    for (const comboId of combosIds) {
      const combo = comboMap.get(comboId);
      if (combo) valorCalculado += combo.preco;
    }

    return this.prisma.pedido.create({
      data: {
        valorTotal: valorCalculado,
        ingressos: {
          connect: ingressosIds.map((id) => ({ id })),
        },
        itensCombo: {
          create: combosIds.map((id) => ({ comboId: id })),
        },
      },
      include: {
        ingressos: true,
        itensCombo: { include: { combo: true } },
      },
    });
  }

  async findAll() {
    return this.prisma.pedido.findMany({
      include: { ingressos: true, itensCombo: { include: { combo: true } } },
    });
  }

  async findOne(id: number) {
    const pedido = await this.prisma.pedido.findUnique({
      where: { id },
      include: { ingressos: true, itensCombo: { include: { combo: true } } },
    });

    if (!pedido)
      throw new NotFoundException('Pedido não processado/encontrado');
    return pedido;
  }
}
