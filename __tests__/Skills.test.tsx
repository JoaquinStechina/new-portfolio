import { describe, it, expect } from "vitest";
import { render, screen, within } from "@testing-library/react";
import Skills from "@/components/Skills/Skills";

const TOOLS: Record<string, string[]> = {
  Backend: [
    "Java",
    "Spring Boot",
    "Hibernate",
    "NodeJS",
    "Express",
    "Python",
    "MySQL",
    "PostgreSQL",
    "SAP APIs",
    "Docker",
    "GitHub Actions",
  ],
  Frontend: [
    "React",
    "Next.js",
    "Angular",
    "TypeScript",
    "JavaScript",
    "HTML5",
    "TanStack Query",
    "Vitest",
  ],
  Design: ["CSS3", "Tailwind CSS", "Figma"],
};

const linksUnder = (suit: string) => {
  const row = screen.getByRole("heading", { level: 3, name: suit }).parentElement!;
  return within(row).getAllByRole("link");
};

describe("Skills", () => {
  it.each(Object.entries(TOOLS))("muestra las herramientas de %s", (suit, tools) => {
    render(<Skills />);
    const names = linksUnder(suit).map((link) => link.lastChild?.textContent);
    expect(names).toEqual(tools);
  });

  it("cada herramienta tiene su logo", () => {
    render(<Skills />);
    for (const link of screen.getAllByRole("link")) {
      expect(link.querySelector("svg path"), link.textContent ?? "").toBeTruthy();
    }
  });
});
