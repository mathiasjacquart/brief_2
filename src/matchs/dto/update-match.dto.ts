import { IsString, IsOptional, MaxLength } from 'class-validator';

export class UpdateMatchDto {
  @IsOptional()
  @IsString()
  @MaxLength(200, { message: 'Le score ne doit pas dépasser 200 caractères' })
  scoreFinal?: string;

  @IsOptional()
  @IsString()
  @MaxLength(200)
  opponent?: string;
}
