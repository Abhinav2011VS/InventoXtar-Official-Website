import { render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, beforeEach } from "vitest";
import App from "./App.jsx";

beforeEach(() => {
  window.history.replaceState({}, "", "/");
});

describe("InventoXtar application", () => {
  it("renders the home page and primary navigation", () => {
    render(<App />);

    expect(screen.getByRole("heading", { name: /small team/i })).toBeInTheDocument();
    expect(screen.getAllByRole("link", { name: "Work" })[0]).toHaveAttribute("href", "/work/");
    expect(screen.getAllByRole("link", { name: "Play" })[0]).toHaveAttribute("href", "/play/");
    expect(screen.getAllByRole("link", { name: /let's talk/i })[0]).toHaveAttribute("href", "/contact/");
  });

  it("filters project cards by category", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole("button", { name: /minecraft 03/i }));

    expect(screen.getByRole("heading", { name: "Copper & Co." })).toBeInTheDocument();
    expect(screen.getByRole("heading", { name: "Afterglow" })).toBeInTheDocument();
    expect(screen.queryByRole("heading", { name: "Flowstate" })).not.toBeInTheDocument();
  });

  it("opens and closes the mobile navigation", async () => {
    const user = userEvent.setup();
    render(<App />);
    const menuButton = screen.getByRole("button", { name: /menu/i });
    const navigation = screen.getByRole("navigation");

    expect(menuButton).toHaveAttribute("aria-expanded", "false");
    await user.click(menuButton);
    expect(menuButton).toHaveAttribute("aria-expanded", "true");
    expect(navigation).toHaveClass("is-open");
    await user.click(menuButton);
    expect(menuButton).toHaveAttribute("aria-expanded", "false");
  });

  it("navigates to the play route without a full page reload", async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getAllByRole("link", { name: "Play" })[0]);

    await waitFor(() => {
      expect(window.location.pathname).toBe("/play/");
      expect(screen.getByRole("heading", { name: /player one/i })).toBeInTheDocument();
    });
    expect(screen.getByText("Forza Horizon 5")).toBeInTheDocument();
  });

  it("renders a useful fallback for an unknown route", () => {
    window.history.replaceState({}, "", "/unknown/");
    render(<App />);

    expect(screen.getByRole("heading", { name: /that page wandered off/i })).toBeInTheDocument();
  });

  it("keeps contact actions safe and explicit", () => {
    render(<App />);

    expect(screen.getByRole("link", { name: /share an idea/i })).toHaveAttribute("href", "/contact/");
    expect(screen.getAllByRole("link", { name: /github/i })[0]).toHaveAttribute("target", "_blank");
  });
});
