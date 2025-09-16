import { IsString, IsNotEmpty, IsOptional, IsMongoId, IsEmail } from 'class-validator';

export class CreateAlunoDto {
  @IsString()
  @IsNotEmpty()
  nome!: string;

  @IsEmail()
  @IsNotEmpty()
  email!: string; 

 @IsMongoId()
 @IsNotEmpty()
 turma!: string;

  @IsOptional()
  @IsMongoId()
  squad?: string; 
}
