import { SessaoService } from './sessao.service';
import { CreateSessaoDto } from './dto/create-sessao.dto';
export declare class SessaoController {
    private readonly sessaoService;
    constructor(sessaoService: SessaoService);
    create(createSessaoDto: CreateSessaoDto): Promise<{
        filme: {
            id: number;
            titulo: string;
            generoId: number;
            duracao: number;
            classificacaoEtaria: number;
        };
        sala: {
            id: number;
            numero: number;
            capacidade: number;
        };
    } & {
        id: number;
        filmeId: number;
        salaId: number;
        dataHorario: Date;
        valorIngresso: number;
    }>;
    findAll(): Promise<({
        filme: {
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
        };
        sala: {
            id: number;
            numero: number;
            capacidade: number;
        };
    } & {
        id: number;
        filmeId: number;
        salaId: number;
        dataHorario: Date;
        valorIngresso: number;
    })[]>;
    findOne(id: number): Promise<{
        filme: {
            id: number;
            titulo: string;
            generoId: number;
            duracao: number;
            classificacaoEtaria: number;
        };
        sala: {
            id: number;
            numero: number;
            capacidade: number;
        };
    } & {
        id: number;
        filmeId: number;
        salaId: number;
        dataHorario: Date;
        valorIngresso: number;
    }>;
}
