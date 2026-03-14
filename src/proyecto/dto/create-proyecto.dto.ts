export class CreateProyectoDto {}
// import { IsEmail, IsNotEmpty, IsString, IsArray, IsOptional, IsInt } from 'class-validator';

  @IsString()
  @IsNotEmpty()
  firstName: string;

  @IsString()
  @IsNotEmpty()
  lastName: string;

  @IsEmail()
  email: string;

  @IsArray()
  @IsInt({ each: true })
  @IsOptional()
  courseIds?: number[];
}
