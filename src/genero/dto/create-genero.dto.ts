import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

// O DTO (Data Transfer Object) define o formato dos dados que a API espera receber.
// Usamos decorators do class-validator para garantir que os dados sejam válidos.
export class CreateGeneroDto {
  @ApiProperty({ description: 'Nome do Gênero do Filme', example: 'Ação' }) // Documentação Swagger
  @IsString() // Garante que é uma string
  @IsNotEmpty() // Garante que não está vazio
  nome: string;
}
