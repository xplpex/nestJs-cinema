import { PrismaService } from '../prisma/prisma.service';
import { CreatePedidoDto } from './dto/create-pedido.dto';
export declare class PedidoService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(createPedidoDto: CreatePedidoDto): Promise<{
        ingressos: {
            id: number;
            sessaoId: number;
            pedidoId: number | null;
            tipo: string;
            valorPago: number;
        }[];
        itensCombo: ({
            combo: {
                id: number;
                nome: string;
                descricao: string;
                preco: number;
            };
        } & {
            id: number;
            pedidoId: number;
            comboId: number;
        })[];
    } & {
        id: number;
        valorTotal: number;
        dataHora: Date;
    }>;
    findAll(): Promise<({
        ingressos: {
            id: number;
            sessaoId: number;
            pedidoId: number | null;
            tipo: string;
            valorPago: number;
        }[];
        itensCombo: ({
            combo: {
                id: number;
                nome: string;
                descricao: string;
                preco: number;
            };
        } & {
            id: number;
            pedidoId: number;
            comboId: number;
        })[];
    } & {
        id: number;
        valorTotal: number;
        dataHora: Date;
    })[]>;
    findOne(id: number): Promise<{
        ingressos: {
            id: number;
            sessaoId: number;
            pedidoId: number | null;
            tipo: string;
            valorPago: number;
        }[];
        itensCombo: ({
            combo: {
                id: number;
                nome: string;
                descricao: string;
                preco: number;
            };
        } & {
            id: number;
            pedidoId: number;
            comboId: number;
        })[];
    } & {
        id: number;
        valorTotal: number;
        dataHora: Date;
    }>;
}
