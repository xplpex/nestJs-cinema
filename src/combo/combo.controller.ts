import {
  Controller,
  Get,
  Post,
  Body,
  Param,
  ParseIntPipe,
} from '@nestjs/common';
import { ComboService } from './combo.service';
import { CreateComboDto } from './dto/create-combo.dto';
import { ApiTags, ApiOperation } from '@nestjs/swagger';

@ApiTags('Combos de Lanche')
@Controller('combo')
export class ComboController {
  constructor(private readonly comboService: ComboService) {}

  @Post()
  @ApiOperation({ summary: 'Cadastra um novo produto na bomboniere/combo' })
  create(@Body() createComboDto: CreateComboDto) {
    return this.comboService.create(createComboDto);
  }

  @Get()
  @ApiOperation({ summary: 'Listar todos os combos disponíveis para compra' })
  findAll() {
    return this.comboService.findAll();
  }

  @Get(':id')
  @ApiOperation({ summary: 'Consultar Combo pelo ID' })
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.comboService.findOne(id);
  }
}
