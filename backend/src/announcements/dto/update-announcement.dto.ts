// src/announcements/dto/update-status.dto.ts
import { IsIn } from 'class-validator';

export class UpdateStatusDto {
  @IsIn(['active', 'closed'])
  status: 'active' | 'closed';
}
