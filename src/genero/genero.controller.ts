import { Controller, Get, Post, Body, Param, ParseIntPipe } from '@nestjs/common';
import { GeneroService } from './genero.service';
import { CreateGeneroDto } from './dto/create-genero.dto';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Gêneros') // Configura o título do agrupamento no Swagger
@Controller('genero') // Define que a rota base é /genero
export class GeneroController {
  // Recebe a dependência do Service automaticamente
  constructor(private readonly generoService: GeneroService) {}

  // O decorator @Post() mapeia as requisições HTTP POST para /genero
  @Post()
  @ApiOperation({ summary: 'Cria um novo gênero' })
  create(@Body() createGeneroDto: CreateGeneroDto) {
    // Delega totalmente a execução para o Service (Desacoplamento)
    return this.generoService.create(createGeneroDto);
  }

  // Mapeia requisições GET para /genero
  @Get()
  @ApiOperation({ summary: 'Lista todos os gêneros' })
  findAll() {
    return this.generoService.findAll();
  }

  // Mapeia requisições GET para /genero/:id
  @Get(':id')
  @ApiOperation({ summary: 'Busca um gênero pelo ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    // Perceba o ParseIntPipe, ele converte o ID que vem como String na URL para Number
    return this.generoService.findOne(id);
  }
}
