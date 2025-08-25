import type { Announcement } from "../utils/types";
import { updateAnnouncementStatus } from "../utils/helper";

interface Props {
  item: Announcement;
  onUpdated: () => void;
}

export default function AnnouncementItem({ item, onUpdated }: Props) {
  async function handleClose() {
    await updateAnnouncementStatus(item.id, "closed");
    onUpdated();
  }

  return (
    <div className="border p-3 rounded flex justify-between items-center">
      <div>
        <h3 className="font-bold">{item.title}</h3>
        <p className="text-sm text-gray-600">{item.description}</p>
        <span
          className={`text-xs px-2 py-1 rounded ${
            item.status === "active" ? "bg-green-100 text-green-700" : "bg-gray-200 text-gray-600"
          }`}
        >
          {item.status}
        </span>
      </div>
      {item.status === "active" && (
        <button
          onClick={handleClose}
          className="bg-red-500 text-white px-3 py-1 rounded"
        >
          Close
        </button>
      )}
    </div>
  );
}
