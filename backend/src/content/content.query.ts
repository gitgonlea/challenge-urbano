import { IsOptional, IsString } from 'class-validator';
import { Transform } from 'class-transformer';

export class ContentQuery {
  @IsOptional()
  @IsString()
  @Transform(({ value }) => value?.toString().trim())
  name?: string;

  @IsOptional()
  @IsString()
  @Transform(({ value }) => value?.toString().trim())
  description?: string;
}