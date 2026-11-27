import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import App from "../App";

describe("App renders all five sections", () => {
  it("loads without a blank screen and renders the hero thesis", () => {
    render(<App />);
    // The hero is the page's single h1.
    expect(
      screen.getByRole("heading", {
        level: 1,
        name: "Architect of Convergence",
      }),
    ).toBeInTheDocument();
  });

  it("renders all five sections with substantive content", () => {
    render(<App />);

    // Thesis
    expect(screen.getByText("Privacy Thesis")).toBeInTheDocument();
    expect(screen.getByText("Privacy as a Default")).toBeInTheDocument();

    // Convergence
    expect(screen.getByText("Caffeine AI on ICP")).toBeInTheDocument();
    expect(screen.getByText("FVM / Filecoin")).toBeInTheDocument();
    expect(screen.getByText("Stellar's VM")).toBeInTheDocument();
    expect(screen.getByText("Quant's Overledger")).toBeInTheDocument();
    expect(screen.getByText("Hyperledger")).toBeInTheDocument();

    // Defense
    expect(
      screen.getByText(
        "Digital twins on an immutable ledger bring accountability to defense procurement.",
      ),
    ).toBeInTheDocument();
    expect(screen.getByText("Digital Twins")).toBeInTheDocument();
    expect(screen.getByText("Immutable Ledger")).toBeInTheDocument();

    // Stack
    expect(
      screen.getByRole("heading", { level: 2, name: "Trustless Stack" }),
    ).toBeInTheDocument();
    expect(screen.getByText("Identity")).toBeInTheDocument();
    expect(screen.getByText("Consensus")).toBeInTheDocument();

    // Contact
    expect(screen.getByText("Let's build what's next.")).toBeInTheDocument();
  });

  it("renders the five section anchors with the expected ids", () => {
    render(<App />);
    expect(document.getElementById("thesis")).not.toBeNull();
    expect(document.getElementById("convergence")).not.toBeNull();
    expect(document.getElementById("defense")).not.toBeNull();
    expect(document.getElementById("stack")).not.toBeNull();
    expect(document.getElementById("contact")).not.toBeNull();
  });
});
