import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString, IsNumber, Min } from 'class-validator';

export class CreateFilmeDto {
  @ApiProperty({
    description: 'Título do filme',
    example: 'Vingadores: Ultimato',
  })
  @IsString()
  @IsNotEmpty()
  titulo: string;

  @ApiProperty({
    description: 'ID do gênero (deve já existir no banco)',
    example: 1,
  })
  @IsNumber()
  @Min(1)
  generoId: number;

  @ApiProperty({ description: 'Duração do filme em minutos', example: 181 })
  @IsNumber()
  @Min(1)
  duracao: number;

  @ApiProperty({
    description: 'Classificação etária (0 significa livre)',
    example: 12,
  })
  @IsNumber()
  @Min(0)
  classificacaoEtaria: number;
}
