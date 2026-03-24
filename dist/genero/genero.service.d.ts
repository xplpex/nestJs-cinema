import { PrismaService } from '../prisma/prisma.service';
import { CreateGeneroDto } from './dto/create-genero.dto';
export declare class GeneroService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(createGeneroDto: CreateGeneroDto): Promise<{
        nome: string;
        id: number;
    }>;
    findAll(): Promise<{
        nome: string;
        id: number;
    }[]>;
    findOne(id: number): Promise<{
        nome: string;
        id: number;
    }>;
}
