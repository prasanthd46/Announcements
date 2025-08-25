import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import { describe, it, expect, beforeEach, vi, }  from "vitest";
import type {Mock} from "vitest";
import AnnouncementForm from "../src/components/AnnouncementForm";

// Mock fetch
global.fetch = vi.fn();

describe("AnnouncementForm", () => {
  beforeEach(() => {
    (fetch as Mock).mockClear();
  });

  it("disables submit when title is empty", () => {
    render(<AnnouncementForm onCreated={() => {}} />);
    const button = screen.getByRole("button", { name: /create/i });
    expect(button).toBeDisabled();
  });

  it("submits with title", async () => {
    (fetch as Mock).mockResolvedValueOnce({
      ok: true,
      json: async () => ({ id: 1, title: "Test", status: "open" }),
    });

    render(<AnnouncementForm onCreated={() => {}} />);
    const input = screen.getByPlaceholderText(/title \*/i);
    fireEvent.change(input, { target: { value: "New Announcement" } });

    const button = screen.getByRole("button", { name: /create/i });
    expect(button).not.toBeDisabled();

    fireEvent.click(button);

    await waitFor(() => {
  expect(fetch).toHaveBeenCalledWith(
    "http://localhost:3000/api/announcements",
    expect.objectContaining({
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        title: "New Announcement",
        description: "",
      }),
    })
  );
});
});
})
