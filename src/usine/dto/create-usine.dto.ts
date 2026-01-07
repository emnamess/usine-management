import { IsString, IsDate, IsBoolean, IsNumber } from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateUsineDto {
  @IsString()
  nom: string;

  @IsDate()
  @Transform(({ value }) => new Date(value))  // Transform the date string into a Date object
  dateConstruction: Date;

  @IsBoolean()
  statut: boolean;

  @IsNumber()
  nbrEmployee: number;
}
