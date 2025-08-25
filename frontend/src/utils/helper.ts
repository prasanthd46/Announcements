import type { Announcement, CreateAnnouncementInput } from "./types";


const API_BASE = "http://localhost:3000/api/announcements"; 


export async function fetchAnnouncements(): Promise<Announcement[]> {
  const res = await fetch(API_BASE);
  if (!res.ok) throw new Error("Failed to fetch announcements");
  return res.json();
}

export async function createAnnouncement(data: CreateAnnouncementInput): Promise<Announcement> {
  const res = await fetch(API_BASE, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("Failed to create announcement");
  return res.json();
}

export async function updateAnnouncementStatus(id: number, status: "active" | "closed"): Promise<Announcement> {
  const res = await fetch(`${API_BASE}/${id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ status }),
  });
  if (!res.ok) throw new Error("Failed to update status");
  return res.json();
}
