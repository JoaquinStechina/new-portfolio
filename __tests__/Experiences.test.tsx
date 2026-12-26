import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import Experiences from "@/components/Experiences/Experiences";

describe("Experiences", () => {
  it("empieza por el trabajo actual, con su carta abierta", () => {
    render(<Experiences />);
    const [first] = screen.getAllByRole("button");
    expect(first).toHaveTextContent("Crosetto Ingeniería");
    expect(first).toHaveTextContent("2026 - Present");
    expect(first).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByText("Fullstack Developer")).toBeInTheDocument();
  });

  it("Rocking termina en 2026", () => {
    render(<Experiences />);
    expect(screen.getByRole("button", { name: /Rocking/ })).toHaveTextContent("2025 - 2026");
  });

  it("cada empresa tiene su logo", () => {
    render(<Experiences />);
    for (const button of screen.getAllByRole("button")) {
      expect(button.querySelector(".job-logo svg"), button.textContent ?? "").toBeTruthy();
    }
  });
});
