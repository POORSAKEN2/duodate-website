import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, fireEvent, waitFor } from "@testing-library/react";
import StoreBadges from "@/components/StoreBadges";
import WaitlistModal from "@/components/WaitlistModal";

afterEach(() => {
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("StoreBadges", () => {
  it("links only to DuoDate's Google Play listing", () => {
    render(<StoreBadges />);

    expect(screen.getByRole("link")).toHaveAttribute(
      "href",
      "https://play.google.com/store/apps/details?id=website.duodate.app"
    );
    expect(screen.getByRole("button", { name: /Coming soon on the App Store/i })).toBeDisabled();
    expect(screen.queryByText(/Join waitlist/i)).not.toBeInTheDocument();
  });
});

describe("WaitlistModal", () => {
  it("shows an email field and Android-first note", () => {
    render(<WaitlistModal onClose={vi.fn()} />);

    expect(screen.getByRole("dialog")).toBeInTheDocument();
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/what phone do you use/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/notify me when DuoDate is available on Google Play/i)).not.toBeChecked();
    expect(
      screen.getByText(/due to (a )?limited budget/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/launch on Android/)).toBeInTheDocument();
  });

  it("submits email to FormSubmit and shows success message", async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, json: async () => ({}) });
    vi.stubGlobal("fetch", fetchMock);

    render(<WaitlistModal onClose={vi.fn()} />);
    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: "fan@example.com" },
    });
    fireEvent.change(screen.getByLabelText(/what phone do you use/i), {
      target: { value: "ios" },
    });
    fireEvent.click(screen.getByLabelText(/notify me/i));
    fireEvent.submit(screen.getByTestId("waitlist-form"));

    await waitFor(() => {
      expect(screen.getByText(/you're on the list/i)).toBeInTheDocument();
    });
    expect(fetchMock).toHaveBeenCalledWith(
      "https://formsubmit.co/ajax/jaldevecais2@gmail.com",
      expect.objectContaining({ method: "POST" })
    );
    const body = JSON.parse(fetchMock.mock.calls[0][1].body);
    expect(body.email).toBe("fan@example.com");
    expect(body.os).toBe("ios");
    expect(body.notify_play_store).toBe("yes");
  });

  it("shows an error message when the request fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("network down")));

    render(<WaitlistModal onClose={vi.fn()} />);
    fireEvent.change(screen.getByLabelText(/email/i), {
      target: { value: "fan@example.com" },
    });
    fireEvent.submit(screen.getByTestId("waitlist-form"));

    await waitFor(() => {
      expect(screen.getByText(/something went wrong/i)).toBeInTheDocument();
    });
  });

  it("calls onClose with the close button", () => {
    const onClose = vi.fn();
    render(<WaitlistModal onClose={onClose} />);

    fireEvent.click(screen.getByRole("button", { name: /close/i }));
    expect(onClose).toHaveBeenCalledOnce();
  });
});
