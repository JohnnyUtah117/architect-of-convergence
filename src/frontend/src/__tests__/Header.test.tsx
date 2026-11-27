import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { Header } from "../components/Header";

describe("Header navigation", () => {
  beforeEach(() => {
    // jsdom has no scrollIntoView; stub it to observe the scroll target.
    Element.prototype.scrollIntoView = vi.fn();
  });

  it("renders a nav link for each of the five sections", () => {
    render(<Header />);
    const nav = screen.getByRole("navigation", { name: "Primary" });
    for (const label of [
      "Thesis",
      "Convergence",
      "Defense",
      "Stack",
      "Contact",
    ]) {
      expect(
        within(nav).getByRole("link", { name: label }),
      ).toBeInTheDocument();
    }
  });

  it("scrolls to the target section when a nav link is clicked", async () => {
    const user = userEvent.setup();
    render(<Header />);

    // Provide the target section in the DOM so scrollIntoView is invoked.
    const section = document.createElement("section");
    section.id = "defense";
    document.body.appendChild(section);

    const link = screen.getByRole("link", { name: "Defense" });
    await user.click(link);

    expect(Element.prototype.scrollIntoView).toHaveBeenCalled();
    document.body.removeChild(section);
  });
});
