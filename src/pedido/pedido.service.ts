import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePedidoDto } from './dto/create-pedido.dto';

@Injectable()
export class PedidoService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createPedidoDto: CreatePedidoDto) {
    const ingressos = await this.prisma.ingresso.findMany({
      where: { id: { in: createPedidoDto.ingressosIds } }
    });
    const combos = await this.prisma.combo.findMany({
      where: { id: { in: createPedidoDto.combosIds } }
    });
    if (ingressos.length !== createPedidoDto.ingressosIds.length) {
      throw new NotFoundException('Algum Ingresso listado não foi encontrado no banco.');
    }
    if (combos.length !== createPedidoDto.combosIds.length) {
      throw new NotFoundException('Algum Combo listado não foi encontrado no banco.');
    }
    let valorCalculado = 0;
    for (const ingresso of ingressos) {
      valorCalculado += ingresso.valorPago;
    }
    for (const combo of combos) {
      valorCalculado += combo.preco;
    }
    return this.prisma.pedido.create({
      data: {
        valorTotal: valorCalculado,
        ingressos: {
          connect: createPedidoDto.ingressosIds.map(id => ({ id }))
        },
        combos: {
          connect: createPedidoDto.combosIds.map(id => ({ id }))
        }
      },
      include: {
        ingressos: true,
        combos: true
      }
    });
  }

  async findAll() {
    return this.prisma.pedido.findMany({
      include: { ingressos: true, combos: true }
    });
  }

  async findOne(id: number) {
    const pedido = await this.prisma.pedido.findUnique({
      where: { id },
      include: { ingressos: true, combos: true }
    });

    if (!pedido) throw new NotFoundException('Pedido não processado/encontrado');
    return pedido;
  }
}
