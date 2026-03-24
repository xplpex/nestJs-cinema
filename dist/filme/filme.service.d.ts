import { PrismaService } from '../prisma/prisma.service';
import { CreateFilmeDto } from './dto/create-filme.dto';
export declare class FilmeService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    create(createFilmeDto: CreateFilmeDto): Promise<{
        genero: {
            nome: string;
            id: number;
        };
    } & {
        id: number;
        titulo: string;
        generoId: number;
        duracao: number;
        classificacaoEtaria: number;
    }>;
    findAll(): Promise<({
        genero: {
            nome: string;
            id: number;
        };
    } & {
        id: number;
        titulo: string;
        generoId: number;
        duracao: number;
        classificacaoEtaria: number;
    })[]>;
    findOne(id: number): Promise<{
        genero: {
            nome: string;
            id: number;
        };
    } & {
        id: number;
        titulo: string;
        generoId: number;
        duracao: number;
        classificacaoEtaria: number;
    }>;
}
