import { PedidoService } from './pedido.service';
import { CreatePedidoDto } from './dto/create-pedido.dto';
export declare class PedidoController {
    private readonly pedidoService;
    constructor(pedidoService: PedidoService);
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
