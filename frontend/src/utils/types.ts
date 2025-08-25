export interface Announcement {
  id: number;
  title: string;
  description?: string;
  status: 'active' | 'closed';
  createdAt: string;
}

export interface CreateAnnouncementInput {
  title: string;
  description?: string;
}
