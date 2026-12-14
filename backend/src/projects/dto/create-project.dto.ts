import {
  IsArray,
  IsBoolean,
  IsOptional,
  IsString,
  IsUrl,
  ValidateIf,
  MaxLength,
  MinLength,
  IsIn,
} from 'class-validator';

export class CreateProjectDto {
  @IsString()
  @MinLength(2)
  @MaxLength(120)
  name: string;

  @IsString()
  @IsIn(['Website', 'Telegram bot', 'Web application', 'Other'])
  type: string;

  @IsOptional()
  @IsString()
  @MaxLength(120)
  category?: string;

  @IsString()
  @MinLength(2)
  @MaxLength(2000)
  description: string;

  @IsArray()
  @IsString({ each: true })
  tech: string[];

  @ValidateIf((_object, value) => value !== '')
  @IsUrl({ require_protocol: true })
  demo?: string;

  @ValidateIf((_object, value) => value !== '')
  @IsUrl({ require_protocol: true })
  github?: string;

  @ValidateIf((_object, value) => value !== '')
  @IsUrl({ require_protocol: true })
  image?: string;

  @IsOptional()
  @IsBoolean()
  published?: boolean;
}
