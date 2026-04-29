import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString, Min } from 'class-validator';

export class CreateComboDto {
  @ApiProperty({
    description: 'Nome do Combo',
    example: 'Pipoca Grande + Refri 500ml',
  })
  @IsString()
  @IsNotEmpty()
  nome: string;

  @ApiProperty({
    description: 'Descrição dos itens inclusos no combo',
    example: 'Acompanha M&Ms',
  })
  @IsString()
  @IsNotEmpty()
  descricao: string;

  @ApiProperty({
    description: 'Valor financeiro do combo inteiro',
    example: 45.9,
  })
  @IsNumber()
  @Min(0)
  preco: number;
}
