import { useState } from "react";
import AnnouncementForm from "../components/AnnouncementForm";
import AnnouncementList from "../components/AnnouncementList";

export default function HomePage() {
  const [reload, setReload] = useState(0);

  return (
    <div className="max-w-md mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Announcements</h1>
      <AnnouncementForm onCreated={() => setReload((x) => x + 1)} />
      <AnnouncementList reloadTrigger={reload} />
    </div>
  );
}
