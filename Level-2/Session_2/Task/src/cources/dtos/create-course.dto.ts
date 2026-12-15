import { IsInt, IsNotEmpty, IsPositive, IsString } from 'class-validator';

export class CreateCourseDto {
  @IsString()
  @IsNotEmpty()
  public title: string;

  @IsString()
  @IsNotEmpty()
  public description: string;

  @IsString()
  @IsNotEmpty()
  public instructor: string;

  @IsString()
  @IsNotEmpty()
  public category: string;

  @IsInt()
  @IsPositive()
  public duration: number;
}