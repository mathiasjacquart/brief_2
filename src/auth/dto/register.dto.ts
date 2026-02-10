import { IsEmail, IsString, MinLength, MaxLength, IsOptional, IsEnum } from 'class-validator';
import { ENUM_MEMBER_ROLE } from 'src/members/interfaces/members.interface';

export class RegisterDto {
  @IsEmail({}, { message: 'Veuillez fournir une adresse email valide' })
  email: string;

  @IsString({ message: 'Le mot de passe doit être une chaîne de caractères' })
  @MinLength(8, { message: 'Le mot de passe doit contenir au moins 8 caractères' })
  @MaxLength(50, { message: 'Le mot de passe ne doit pas dépasser 50 caractères' })
  password: string;

  @IsString({ message: 'Le prénom doit être une chaîne de caractères' })
  @MinLength(1, { message: 'Le prénom est requis' })
  firstName: string;

  @IsString({ message: 'Le nom doit être une chaîne de caractères' })
  @MinLength(1, { message: 'Le nom est requis' })
  lastName: string;

  @IsOptional()
  @IsEnum(ENUM_MEMBER_ROLE, {
    message: 'Le rôle doit être l\'une des valeurs : player, coach, contributor',
  })
  role?: ENUM_MEMBER_ROLE;
}