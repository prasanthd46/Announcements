import { useEffect, useState } from "react";
import { fetchAnnouncements } from "../utils/helper";
import type { Announcement } from "../utils/types";
import AnnouncementItem from "./AnnouncementItem";

interface Props {
  reloadTrigger: number;
}

export default function AnnouncementList({ reloadTrigger }: Props) {
  const [data, setData] = useState<Announcement[]>([]);
  const [loading, setLoading] = useState(true);

  async function load() {
    setLoading(true);
    try {
      const res = await fetchAnnouncements();
      setData(res);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
  }, [reloadTrigger]);

  if (loading) return <p>Loading...</p>;
  if (!data.length) return <p>No announcements yet.</p>;

  return (
    <div className="flex flex-col gap-2">
      {data.map((item) => (
        <AnnouncementItem key={item.id} item={item} onUpdated={load} />
      ))}
    </div>
  );
}
