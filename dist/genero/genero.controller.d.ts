import { GeneroService } from './genero.service';
import { CreateGeneroDto } from './dto/create-genero.dto';
export declare class GeneroController {
    private readonly generoService;
    constructor(generoService: GeneroService);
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
