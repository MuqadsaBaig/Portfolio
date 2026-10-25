import { ApiProperty, PartialType } from '@nestjs/swagger';
import { ContentStatus } from '@portfolio/shared';
import { Transform } from 'class-transformer';
import { ArrayMaxSize, IsArray, IsEnum, IsHexColor, IsInt, IsObject, IsOptional, IsString, IsUrl, Matches, MaxLength, MinLength } from 'class-validator';
import { ContentKind } from './content-block.entity';

export class CreateProjectDto {
  @IsString() @MinLength(2) @MaxLength(80) title: string;
  @IsString() @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/) slug: string;
  @IsString() @MaxLength(80) eyebrow: string;
  @IsString() @MinLength(20) @MaxLength(500) summary: string;
  @IsString() @MinLength(20) @MaxLength(1200) problem: string;
  @IsArray() @ArrayMaxSize(12) @IsString({ each: true }) contribution: string[];
  @IsArray() @ArrayMaxSize(20) @IsString({ each: true }) technologies: string[];
  @IsEnum(['platform', 'ai', 'full-stack']) category: 'platform' | 'ai' | 'full-stack';
  @IsEnum(ContentStatus) status: ContentStatus;
  @Transform(({ value }) => Number(value)) @IsInt() order: number;
  @IsHexColor() accent: string;
  @IsArray() @ArrayMaxSize(10) @IsString({ each: true }) architecture: string[];
  @IsOptional() @IsUrl({ require_tld: false }) imageUrl?: string | null;
}

export class UpdateProjectDto extends PartialType(CreateProjectDto) {}

export class CreateContentDto {
  @IsEnum(ContentKind) kind: ContentKind;
  @IsString() @MinLength(2) @MaxLength(100) title: string;
  @IsString() @Matches(/^[a-z0-9]+(?:-[a-z0-9]+)*$/) slug: string;
  @IsObject() data: Record<string, unknown>;
  @IsEnum(ContentStatus) status: ContentStatus;
  @Transform(({ value }) => Number(value)) @IsInt() order: number;
}

export class UpdateContentDto extends PartialType(CreateContentDto) {}
