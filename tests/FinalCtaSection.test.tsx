import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import FinalCtaSection from "@/components/FinalCtaSection";
import Footer from "@/components/Footer";

describe("FinalCtaSection Component", () => {
  it("renders section with scroll-mt-20 anchor offset, H2 headline, and subhead", () => {
    const { container } = render(<FinalCtaSection />);

    const section = container.querySelector("#download");
    expect(section).toBeInTheDocument();
    expect(section).toHaveClass("scroll-mt-20");

    expect(
      screen.getByRole("heading", {
        level: 2,
        name: "Date night starts before you leave the house.",
      })
    ).toBeInTheDocument();

    expect(
      screen.getByText(
        "Download DuoDate, invite your person, and lock in your first date in under two minutes."
      )
    ).toBeInTheDocument();
  });

  it("renders perched mascot illustration with valid attributes", () => {
    render(<FinalCtaSection />);

    const mascotImg = screen.getByAltText(/Huff and Chihi perched together/i);
    expect(mascotImg).toBeInTheDocument();
    expect(mascotImg).toHaveAttribute("src", expect.stringContaining("reunion.png"));
  });

  it("renders the quiet steps line", () => {
    render(<FinalCtaSection />);

    expect(screen.getByText(/Download for two/)).toBeInTheDocument();
    expect(screen.getByText(/Pick your vibe/)).toBeInTheDocument();
    expect(screen.getByText(/Step out in/)).toBeInTheDocument();
  });

  it("offers Android downloads and shows iOS as coming soon", () => {
    render(<FinalCtaSection />);

    expect(screen.getByRole("link", { name: "Download on Play Store" })).toBeInTheDocument();
    expect(screen.getByRole("button", { name: /App Store/i })).toBeDisabled();

    expect(screen.getByText(/100% Private/)).toBeInTheDocument();
  });
});

describe("Footer Component", () => {
  it("renders brand logo, tagline, navigation links, and copyright", () => {
    render(<Footer />);

    expect(screen.getByText("DuoDate")).toBeInTheDocument();
    expect(
      screen.getByText("Built exclusively for couples who still date each other.")
    ).toBeInTheDocument();

    expect(screen.getByRole("link", { name: "Privacy Policy" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Terms of Service" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Support" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "Instagram" })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: "TikTok" })).toBeInTheDocument();

    expect(screen.getByText(/© 2026 DuoDate\. All rights reserved\./i)).toBeInTheDocument();
  });
});
