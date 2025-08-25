// src/announcements/dto/create-announcement.dto.ts
import { IsString, IsOptional } from 'class-validator';

export class CreateAnnouncementDto {
  @IsString()
  title: string;

  @IsOptional()
  @IsString()
  description?: string;
}
