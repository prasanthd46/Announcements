import { useState } from "react";
import { createAnnouncement } from "../utils/helper";

interface Props {
  onCreated: () => void;
}

export default function AnnouncementForm({ onCreated }: Props) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim()) return;

    setLoading(true);
    setError("");
    try {
      await createAnnouncement({ title, description });
      setTitle("");
      setDescription("");
      onCreated();
    } catch {
      setError("Failed to create announcement");
    } finally {
      setLoading(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="p-4 border rounded mb-4 flex flex-col gap-2">
      <input
        className="border p-2 rounded"
        placeholder="Title *"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        disabled={loading}
      />
      <textarea
        className="border p-2 rounded"
        placeholder="Description (optional)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        disabled={loading}
      />
      <button
        className="bg-blue-500 text-white p-2 rounded disabled:opacity-50"
        type="submit"
        disabled={!title.trim() || loading}
      >
        {loading ? "Saving..." : "Create"}
      </button>
      {error && <p className="text-red-500">{error}</p>}
    </form>
  );
}
