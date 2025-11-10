import { IsString, IsNotEmpty, MaxLength, IsNumber } from 'class-validator';

export class CreateLocalidadDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  nombre: string;

  @IsNumber()
  provinciaId: number;
}

export class UpdateLocalidadDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  nombre: string;

  @IsNumber()
  provinciaId: number;
}
