import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreatePedidoDto } from './dto/create-pedido.dto';

@Injectable()
export class PedidoService {
  constructor(private readonly prisma: PrismaService) {}

  async create(createPedidoDto: CreatePedidoDto) {
    // 1. Busca os ingressos reais vinculados no DTO
    const ingressos = await this.prisma.ingresso.findMany({
      where: { id: { in: createPedidoDto.ingressosIds } }
    });

    // 2. Busca os combos reais no carrinho
    const combos = await this.prisma.combo.findMany({
      where: { id: { in: createPedidoDto.combosIds } }
    });

    // Garante que a pessoa não incluiu um ID que não está cadastrado
    if (ingressos.length !== createPedidoDto.ingressosIds.length) {
      throw new NotFoundException('Algum Ingresso listado não foi encontrado no banco.');
    }
    if (combos.length !== createPedidoDto.combosIds.length) {
      throw new NotFoundException('Algum Combo listado não foi encontrado no banco.');
    }

    // ==========================================
    // REGRA DE NEGÓCIO: Cálculo de Total (Pedido)
    // Somar automaticamente o valor de todos os ingressos e combos incluídos.
    // ==========================================
    let valorCalculado = 0;
    
    // Soma o 'valorPago' de todos ingressos
    for (const ingresso of ingressos) {
      valorCalculado += ingresso.valorPago;
    }

    // Soma o 'preco' de todos os combos
    for (const combo of combos) {
      valorCalculado += combo.preco;
    }

    // Efetua a criação do registro final de Pedido acoplando as relações N:N e 1:N 
    // com o Prisma "connect" na mesma transação atômica.
    return this.prisma.pedido.create({
      data: {
        valorTotal: valorCalculado, // Valor definido dinamicamente pelo service!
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
