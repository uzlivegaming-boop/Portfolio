import {
  IsArray,
  IsBoolean,
  IsIn,
  IsOptional,
  IsString,
  IsUrl,
  MaxLength,
  MinLength,
  ValidateIf,
} from 'class-validator';

export class UpdateProjectDto {
  @IsOptional()
  @IsString()
  @MinLength(2)
  @MaxLength(120)
  name?: string;

  @IsOptional()
  @IsString()
  @IsIn(['Website', 'Telegram bot', 'Web application', 'Other'])
  type?: string;

  @IsOptional()
  @IsString()
  @MaxLength(120)
  category?: string;

  @IsOptional()
  @IsString()
  @MinLength(2)
  @MaxLength(2000)
  description?: string;

  @IsOptional()
  @IsArray()
  @IsString({ each: true })
  tech?: string[];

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
