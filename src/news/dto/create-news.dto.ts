import { IsString, MinLength } from 'class-validator';

export class CreateNewsDto {
  @IsString({ message: 'Le titre doit être une chaîne de caractères' })
  @MinLength(1, { message: 'Le titre est requis' })
  title: string;

  @IsString({ message: 'Le contenu doit être une chaîne de caractères' })
  @MinLength(1, { message: 'Le contenu est requis' })
  content: string;
}
