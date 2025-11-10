import { IsString, IsNotEmpty, MaxLength } from 'class-validator';

export class CreateProvinciaDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  nombre: string;
}

export class UpdateProvinciaDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  nombre: string;
}
