import { PrismaService } from '../prisma/prisma.service';
import { CreateComboDto } from './dto/create-combo.dto';
export declare class ComboService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(createComboDto: CreateComboDto): Promise<{
        nome: string;
        id: number;
        descricao: string;
        preco: number;
    }>;
    findAll(): Promise<{
        nome: string;
        id: number;
        descricao: string;
        preco: number;
    }[]>;
    findOne(id: number): Promise<{
        nome: string;
        id: number;
        descricao: string;
        preco: number;
    }>;
}
