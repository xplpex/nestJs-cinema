import { ApiProperty } from '@nestjs/swagger';
import { IsArray, IsNumber } from 'class-validator';

export class CreatePedidoDto {
  @ApiProperty({
    description: 'Lista de IDs de Ingressos atrelados a compra',
    example: [1, 2],
  })
  @IsArray()
  @IsNumber({}, { each: true })
  ingressosIds: number[];

  @ApiProperty({
    description: 'Lista de IDs de Lanches/Combos selecionados',
    example: [1],
  })
  @IsArray()
  @IsNumber({}, { each: true })
  combosIds: number[];
}
