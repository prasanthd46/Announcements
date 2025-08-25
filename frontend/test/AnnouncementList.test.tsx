import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import AnnouncementForm from "../src/components/AnnouncementForm";

describe("AnnouncementForm", () => {
  it("disables submit when title is empty", () => {
    render(<AnnouncementForm onCreated={() => {}} />);
    const button = screen.getByRole("button", { name: /create/i });
    expect(button).toBeDisabled();
  });

  it("enables submit when title is filled", () => {
    render(<AnnouncementForm onCreated={() => {}} />);
    const input = screen.getByPlaceholderText(/title/i);
    fireEvent.change(input, { target: { value: "Test announcement" } });
    const button = screen.getByRole("button", { name: /create/i });
    expect(button).toBeEnabled();
  });
});
