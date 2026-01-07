import { IsString, IsDate, IsBoolean, IsNumber, IsOptional } from 'class-validator';

export class UpdateUsineDto {
  @IsOptional()
  @IsString()
  nom?: string;

  @IsOptional()
  @IsDate()
  dateConstruction?: Date;

  @IsOptional()
  @IsBoolean()
  statut?: boolean;

  @IsOptional()
  @IsNumber()
  nbrEmployee?: number;
}
