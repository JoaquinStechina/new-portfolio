"use client";
import { useCallback, useEffect, useRef, type RefObject } from "react";
import type { Foil } from "@/src/types/ProjectProps";
import { createFoilSheet } from "./foil";

interface Engine {
  /** Lay the foil sheet over this card and tilt it from now on. */
  warm: (slot: HTMLElement) => void;
  /** Pointer position over the warm card, from -1 to 1 on each axis. */
  aim: (x: number, y: number) => void;
  /** Pointer left: sway on its own, or settle flat. */
  release: () => void;
}

/**
 * Drives one card at a time: a 3D tilt through CSS variables and the WebGL
 * foil on top. It only runs while the hand is on screen.
 */
export function useFoil(root: RefObject<HTMLElement | null>, sway: boolean) {
  const engine = useRef<Engine | null>(null);
  const swayRef = useRef(sway);

  useEffect(() => {
    swayRef.current = sway;
  }, [sway]);

  useEffect(() => {
    const node = root.current;
    if (!node || typeof IntersectionObserver === "undefined") return;

    let sheet = createFoilSheet();
    const cut = (card: HTMLElement) => {
      const art = card.querySelector<HTMLElement>(".card-art")!;
      const top = art.offsetTop / card.offsetWidth;
      const bottom = top + art.offsetHeight / card.offsetWidth;
      sheet?.setFoil(card.dataset.foil as Foil, Number(card.dataset.seed), [top, bottom]);
    };
    const printAll = () => {
      if (!sheet) return;
      node.querySelectorAll<HTMLElement>("[data-foil]").forEach((card) => {
        cut(card);
        sheet?.print(card.querySelector(".card-foil")!);
      });
    };
    // If the browser drops the context, the still prints stay
    sheet?.canvas.addEventListener("webglcontextlost", () => {
      sheet?.canvas.remove();
      sheet = null;
    });
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)");
    const now = { x: 0, y: 0 };
    const goal = { x: 0, y: 0 };
    let slot: HTMLElement | null = null;
    let held = false;
    let onScreen = false;
    let frame = 0;
    let last = 0;

    const paint = () => {
      slot?.style.setProperty("--tilt-x", now.x.toFixed(4));
      slot?.style.setProperty("--tilt-y", now.y.toFixed(4));
      sheet?.draw(now.x, now.y);
    };
    const tick = (time: number) => {
      const step = Math.min((time - last) / 1000, 0.05);
      last = time;
      const swaying = !held && swayRef.current && !calm.matches;
      if (swaying) {
        goal.x = Math.sin(time / 1700) * 0.55;
        goal.y = Math.cos(time / 2300) * 0.3;
      }
      const ease = 1 - Math.exp(-step * (held ? 13 : 3.5));
      now.x += (goal.x - now.x) * ease;
      now.y += (goal.y - now.y) * ease;
      paint();
      const settled =
        Math.abs(goal.x - now.x) + Math.abs(goal.y - now.y) < 0.002;
      frame = onScreen && (swaying || !settled) ? requestAnimationFrame(tick) : 0;
    };
    const wake = () => {
      if (frame || !onScreen || !slot || document.hidden) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    };
    const sleep = () => {
      cancelAnimationFrame(frame);
      frame = 0;
    };

    engine.current = {
      warm: (next) => {
        if (next !== slot) {
          slot?.style.removeProperty("--tilt-x");
          slot?.style.removeProperty("--tilt-y");
          slot = next;
          if (sheet) {
            cut(next);
            next.querySelector(".card-foil")?.append(sheet.canvas);
          }
          paint();
        }
        wake();
      },
      aim: (x, y) => {
        held = true;
        goal.x = x;
        goal.y = y;
        wake();
      },
      release: () => {
        held = false;
        goal.x = 0;
        goal.y = 0;
        wake();
      },
    };

    printAll();
    // Names can wrap differently once their font arrives, which moves the art
    document.fonts?.ready.then(() => {
      printAll();
      if (slot) cut(slot);
      paint();
    });

    const observer = new IntersectionObserver(([entry]) => {
      onScreen = entry.isIntersecting;
      if (onScreen) wake();
      else sleep();
    });
    observer.observe(node);
    const onVisibility = () => (document.hidden ? sleep() : wake());
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      sleep();
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibility);
      sheet?.dispose();
      sheet = null;
      engine.current = null;
    };
  }, [root]);

  const warm = useCallback((slot: HTMLElement) => engine.current?.warm(slot), []);
  const aim = useCallback((x: number, y: number) => engine.current?.aim(x, y), []);
  const release = useCallback(() => engine.current?.release(), []);
  return { warm, aim, release };
}
