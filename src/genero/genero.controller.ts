import { Controller, Get, Post, Body, Param, ParseIntPipe } from '@nestjs/common';
import { GeneroService } from './genero.service';
import { CreateGeneroDto } from './dto/create-genero.dto';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Gêneros')
@Controller('genero')
export class GeneroController {
  constructor(private readonly generoService: GeneroService) {}
  @Post()
  @ApiOperation({ summary: 'Cria um novo gênero' })
  create(@Body() createGeneroDto: CreateGeneroDto) {
    return this.generoService.create(createGeneroDto);
  }
  @Get()
  @ApiOperation({ summary: 'Lista todos os gêneros' })
  findAll() {
    return this.generoService.findAll();
  }
  @Get(':id')
  @ApiOperation({ summary: 'Busca um gênero pelo ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.generoService.findOne(id);
  }
}
