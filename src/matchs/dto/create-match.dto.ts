import { IsString, IsDateString, MinLength, IsOptional, MaxLength } from 'class-validator';

export class CreateMatchDto {
  @IsString({ message: 'Le libellé doit être une chaîne de caractères' })
  @MinLength(1, { message: 'Le libellé est requis' })
  label: string;

  @IsDateString(
    {},
    { message: 'La date doit être au format ISO (ex: 2026-02-15T14:00:00.000Z)' },
  )
  date: string;

  @IsString({ message: "L'adversaire doit être une chaîne de caractères" })
  @MinLength(1, { message: "L'adversaire est requis" })
  opponent: string;

  @IsOptional()
  @IsString()
  @MaxLength(200, { message: 'Le score ne doit pas dépasser 200 caractères' })
  scoreFinal?: string;
}
