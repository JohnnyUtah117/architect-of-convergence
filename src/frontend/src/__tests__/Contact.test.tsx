import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it } from "vitest";
import { Contact } from "../components/Contact";
import { CONTACT_EMAIL, SOCIAL_LINKS } from "../lib/constants";

describe("Contact section", () => {
  it("shows the placeholder email and social links", () => {
    render(<Contact />);

    expect(screen.getByText(CONTACT_EMAIL)).toBeInTheDocument();
    expect(screen.getByText("LinkedIn")).toBeInTheDocument();
    expect(screen.getByText("X")).toBeInTheDocument();

    const linkedin = screen.getByRole("link", { name: "LinkedIn" });
    expect(linkedin).toHaveAttribute("href", SOCIAL_LINKS.linkedin);
    expect(linkedin).toHaveAttribute("target", "_blank");

    const x = screen.getByRole("link", { name: "X" });
    expect(x).toHaveAttribute("href", SOCIAL_LINKS.x);
    expect(x).toHaveAttribute("target", "_blank");
  });

  it("shows an on-page success message on submit without a page reload", async () => {
    const user = userEvent.setup();
    render(<Contact />);

    await user.type(screen.getByLabelText("Name"), "Ada Lovelace");
    await user.type(screen.getByLabelText("Email"), "ada@example.com");
    await user.type(screen.getByLabelText("Message"), "Let's build something.");

    await user.click(screen.getByRole("button", { name: /send message/i }));

    expect(screen.getByText("Message sent")).toBeInTheDocument();
    expect(screen.getByText("Thank you, Ada Lovelace.")).toBeInTheDocument();
    expect(screen.getByText("ada@example.com")).toBeInTheDocument();
    // The form is replaced by the success state, not reloaded.
    expect(screen.queryByRole("button", { name: /send message/i })).toBeNull();
  });

  it("shows the on-page success message from the ?contact=success query param", () => {
    // The success state is reachable without clicking the submit button (an
    // external-communication control), so automated tests can verify it via the
    // URL. The form is replaced by the success state, not reloaded.
    window.history.replaceState({}, "", "/?contact=success");
    render(<Contact />);

    expect(screen.getByText("Message sent")).toBeInTheDocument();
    expect(screen.getByText("Thank you, friend.")).toBeInTheDocument();
    expect(screen.queryByRole("button", { name: /send message/i })).toBeNull();
  });
});
