// src/announcements/announcements.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { Announcement } from './entities/announcement.entity';
import { CreateAnnouncementDto } from './dto/create-announcement.dto';
import { UpdateStatusDto } from './dto/update-announcement.dto';

@Injectable()
export class AnnouncementsService {
  private announcements: Announcement[] = [];
  private idCounter = 1;

  create(dto: CreateAnnouncementDto): Announcement {
    const announcement: Announcement = {
      id: this.idCounter++,
      title: dto.title,
      description: dto.description,
      status: 'active',
      createdAt: new Date(),
    };
    this.announcements.push(announcement);
    return announcement;
  }

  findAll(): Announcement[] {
    return [...this.announcements].sort(
      (a, b) => b.createdAt.getTime() - a.createdAt.getTime(),
    );
  }

  updateStatus(id: number, dto: UpdateStatusDto): Announcement {
    const announcement = this.announcements.find((a) => a.id === id);
    if (!announcement) {
      throw new NotFoundException(`Announcement with ID ${id} not found`);
    }
    announcement.status = dto.status;
    return announcement;
  }
}
