import { IsNotEmpty, IsOptional, IsString } from 'class-validator';

export class CreateTarefaDto {
  @IsString()
  @IsNotEmpty({ message: 'Título é obrigatório' })
  title!: string;

  @IsString()
  @IsOptional()
  description?: string;
}
