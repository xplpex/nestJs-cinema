import { ComboService } from './combo.service';
import { CreateComboDto } from './dto/create-combo.dto';
export declare class ComboController {
    private readonly comboService;
    constructor(comboService: ComboService);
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
