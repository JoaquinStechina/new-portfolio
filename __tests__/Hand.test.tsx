import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import Hand from "@/components/Projects/Hand";
import projectsData from "@/components/Projects/projects.json";
import type { Project } from "@/src/types/ProjectProps";

const projects = projectsData as Project[];
const cardOf = (container: HTMLElement) =>
  container.querySelector<HTMLElement>("[data-active]")!;

describe("Hand", () => {
  beforeEach(() => {
    vi.stubGlobal("matchMedia", () => ({ matches: true }));
    Element.prototype.scrollIntoView = vi.fn();
  });

  it("muestra la primera carta al frente y el total", () => {
    const { container } = render(<Hand projects={projects} />);
    expect(within(cardOf(container)).getAllByText(projects[0].name)).toHaveLength(2);
    expect(screen.getByText(new RegExp(`1 of ${projects.length}`))).toBeInTheDocument();
  });

  it("da la vuelta en los extremos", async () => {
    const { container } = render(<Hand projects={projects} />);
    await userEvent.click(screen.getByRole("button", { name: "Previous project" }));
    expect(
      within(cardOf(container)).getAllByText(projects[projects.length - 1].name)
    ).toHaveLength(2);
  });

  it("gira la carta y mueve el foco al dorso", async () => {
    const { container } = render(<Hand projects={projects} />);
    const card = cardOf(container);
    await userEvent.click(within(card).getByText("Turn over"));
    expect(card.querySelector("[data-flipped]")).not.toBeNull();
    expect(card.querySelector('[data-turn="back"]')).toHaveFocus();
  });

  it("mantiene el foco en la carta activa al usar las flechas", async () => {
    const { container } = render(<Hand projects={projects} />);
    cardOf(container).querySelector<HTMLElement>('[data-turn="over"]')!.focus();
    await userEvent.keyboard("{ArrowRight}{ArrowRight}");
    const card = cardOf(container);
    expect(within(card).getAllByText(projects[2].name)).toHaveLength(2);
    expect(card.querySelector('[data-turn="over"]')).toHaveFocus();
  });

  it("despliega todas las cartas y las vuelve a juntar", async () => {
    const { container } = render(<Hand projects={projects} />);
    await userEvent.click(
      screen.getByRole("button", { name: `Lay out all ${projects.length}` })
    );
    expect(container.querySelectorAll(".card[inert]")).toHaveLength(0);
    await userEvent.click(screen.getByRole("button", { name: "Pick up the cards" }));
    expect(container.querySelectorAll(".card[inert]")).toHaveLength(projects.length - 1);
  });

  it("trae al frente la carta elegida y le pasa el foco", async () => {
    const { container } = render(<Hand projects={projects} />);
    await userEvent.click(screen.getByText(`Show ${projects[2].name}`));
    const card = cardOf(container);
    expect(within(card).getAllByText(projects[2].name)).toHaveLength(2);
    expect(card.querySelector('[data-turn="over"]')).toHaveFocus();
  });

  it("no enlaza el código de los proyectos privados", () => {
    const hidden = projects.filter((project) => !project.link);
    render(<Hand projects={projects} />);
    expect(screen.getAllByText("The code is private.")).toHaveLength(hidden.length);
  });
});
