import { PedidoService } from './pedido.service';
import { CreatePedidoDto } from './dto/create-pedido.dto';
export declare class PedidoController {
    private readonly pedidoService;
    constructor(pedidoService: PedidoService);
    create(createPedidoDto: CreatePedidoDto): Promise<{
        ingressos: {
            id: number;
            sessaoId: number;
            tipo: string;
            valorPago: number;
            pedidoId: number | null;
        }[];
        combos: {
            nome: string;
            id: number;
            descricao: string;
            preco: number;
        }[];
    } & {
        id: number;
        valorTotal: number;
        dataHora: Date;
    }>;
    findAll(): Promise<({
        ingressos: {
            id: number;
            sessaoId: number;
            tipo: string;
            valorPago: number;
            pedidoId: number | null;
        }[];
        combos: {
            nome: string;
            id: number;
            descricao: string;
            preco: number;
        }[];
    } & {
        id: number;
        valorTotal: number;
        dataHora: Date;
    })[]>;
    findOne(id: number): Promise<{
        ingressos: {
            id: number;
            sessaoId: number;
            tipo: string;
            valorPago: number;
            pedidoId: number | null;
        }[];
        combos: {
            nome: string;
            id: number;
            descricao: string;
            preco: number;
        }[];
    } & {
        id: number;
        valorTotal: number;
        dataHora: Date;
    }>;
}
