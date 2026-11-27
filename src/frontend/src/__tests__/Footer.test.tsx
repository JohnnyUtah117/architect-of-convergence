import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Footer } from "../components/Footer";
import { CONTACT_EMAIL, SITE_NAME, SOCIAL_LINKS } from "../lib/constants";

describe("Footer", () => {
  it("shows the site name, placeholder email, and social links", () => {
    render(<Footer />);

    expect(screen.getByText(SITE_NAME)).toBeInTheDocument();
    expect(screen.getByText(CONTACT_EMAIL)).toBeInTheDocument();

    const linkedin = screen.getByRole("link", { name: "LinkedIn" });
    expect(linkedin).toHaveAttribute("href", SOCIAL_LINKS.linkedin);
    expect(linkedin).toHaveAttribute("target", "_blank");

    const x = screen.getByRole("link", { name: "X" });
    expect(x).toHaveAttribute("href", SOCIAL_LINKS.x);
    expect(x).toHaveAttribute("target", "_blank");
  });

  it("shows a copyright line with the current year", () => {
    render(<Footer />);
    const year = new Date().getFullYear();
    expect(
      screen.getByText(`© ${year} ${SITE_NAME}. All rights reserved.`),
    ).toBeInTheDocument();
  });
});
