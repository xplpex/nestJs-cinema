import { FilmeService } from './filme.service';
import { CreateFilmeDto } from './dto/create-filme.dto';
export declare class FilmeController {
    private readonly filmeService;
    constructor(filmeService: FilmeService);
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
