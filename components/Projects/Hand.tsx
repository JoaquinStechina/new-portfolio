"use client";
import { ArrowLeft, ArrowRight, GalleryHorizontalEnd, LayoutGrid } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import type { Project } from "@/src/types/ProjectProps";
import ProjectCard from "./ProjectCard/ProjectCard";
import { useFoil } from "./useFoil";
import "./Hand.css";

/** Shortest way around from the active card, so the hand never runs out. */
const offsetFrom = (index: number, active: number, count: number) => {
  const offset = (((index - active) % count) + count) % count;
  return offset > count / 2 ? offset - count : offset;
};

const angleOf = (offset: number) =>
  offset === 0 ? 0 : Math.sign(offset) * (4.4 + 7.8 * Math.abs(offset));

/** Cards further than this from the active one stay out of sight. */
const REACH = 4;

const Hand: React.FC<{ projects: Project[] }> = ({ projects }) => {
  const [active, setActive] = useState(0);
  const [flipped, setFlipped] = useState<string | null>(null);
  const [spread, setSpread] = useState(false);

  const list = useRef<HTMLUListElement>(null);
  const drag = useRef({ id: -1, startX: 0, startTime: 0, moved: false });
  const { warm, aim, release } = useFoil(list, !spread);
  const count = projects.length;

  useEffect(() => {
    const slot = list.current?.children[active];
    if (slot && !spread) warm(slot as HTMLElement);
  }, [active, spread, warm]);

  const go = (step: number) => {
    setFlipped(null);
    setActive((current) => (current + step + count) % count);
  };

  /** Whatever had focus just became inert or left the page. */
  const focusActive = () =>
    list.current
      ?.querySelector<HTMLElement>('[data-active] [data-turn="over"]')
      ?.focus({ preventScroll: true });

  const turn = (id: string, slot: Element | null) => {
    const next = flipped === id ? null : id;
    flushSync(() => setFlipped(next));
    slot
      ?.querySelector<HTMLElement>(`[data-turn="${next ? "back" : "over"}"]`)
      ?.focus({ preventScroll: true });
  };

  const toggleSpread = (event: React.MouseEvent) => {
    const byKeyboard = event.detail === 0;
    if (list.current) list.current.dataset.dealt = "";
    const apply = () => {
      flushSync(() => {
        setFlipped(null);
        setSpread(!spread);
      });
      if (spread) {
        // The page just lost several screens of cards: stay with the hand
        list.current?.scrollIntoView({ block: "nearest", behavior: "instant" });
      } else if (byKeyboard) {
        // This button is now below every card: start from the first one
        list.current
          ?.querySelector<HTMLElement>('[data-turn="over"]')
          ?.focus({ preventScroll: true });
      }
    };
    const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (calm || !document.startViewTransition) apply();
    else document.startViewTransition(apply);
  };

  const onPointerDown = (event: React.PointerEvent) => {
    // A second finger must not take over a drag in progress
    if (!event.isPrimary) return;
    drag.current.moved = false;
    if (spread || event.button !== 0) return;
    drag.current = {
      id: event.pointerId,
      startX: event.clientX,
      startTime: event.timeStamp,
      moved: false,
    };
  };

  const onPointerMove = (event: React.PointerEvent) => {
    const hand = list.current;
    if (!hand) return;

    if (drag.current.id === event.pointerId) {
      const distance = event.clientX - drag.current.startX;
      if (!drag.current.moved && Math.abs(distance) > 8) {
        drag.current.moved = true;
        hand.dataset.dragging = "";
        hand.setPointerCapture(event.pointerId);
      }
      if (drag.current.moved) {
        const degrees = distance / (hand.children[0].clientWidth * 0.068);
        hand.style.setProperty("--drag", `${degrees.toFixed(2)}deg`);
        return;
      }
    }

    if (event.pointerType !== "mouse") return;
    const slot = (event.target as Element).closest<HTMLElement>("[data-foil]");
    if (!slot || (!spread && !slot.hasAttribute("data-active"))) return release();
    if (spread) warm(slot);
    const box = slot.getBoundingClientRect();
    aim(
      ((event.clientX - box.left) / box.width) * 2 - 1,
      ((event.clientY - box.top) / box.height) * 2 - 1
    );
  };

  const onPointerEnd = (event: React.PointerEvent) => {
    if (drag.current.id !== event.pointerId) return;
    drag.current.id = -1;
    const hand = list.current;
    if (!drag.current.moved || !hand) return;

    const distance = event.clientX - drag.current.startX;
    const speed = distance / Math.max(event.timeStamp - drag.current.startTime, 1);
    const steps = Math.round(distance / (hand.children[0].clientWidth * 0.7));
    const flick = Math.abs(speed) > 0.35 ? Math.sign(distance) : 0;
    delete hand.dataset.dragging;
    hand.style.removeProperty("--drag");
    if (event.type === "pointerup" && (steps || flick)) go(-(steps || flick));
  };

  return (
    <div
      className="hand"
      role="group"
      aria-label="Project cards"
      onKeyDown={(event) => {
        const step = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
        if (spread || !step) return;
        // The card that had focus becomes inert, so focus moves to the new one
        const onCard = list.current?.contains(event.target as Node);
        flushSync(() => go(step));
        if (onCard) focusActive();
      }}
    >
      <ul
        ref={list}
        className="hand-cards"
        data-spread={spread || undefined}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerEnd}
        onPointerCancel={onPointerEnd}
        onPointerLeave={release}
        onClickCapture={(event) => {
          // A drag ends in a click we don't want; keyboard clicks have detail 0
          if (!drag.current.moved || event.detail === 0) return;
          drag.current.moved = false;
          event.preventDefault();
          event.stopPropagation();
        }}
        onDragStart={(event) => event.preventDefault()}
      >
        {projects.map((project, index) => {
          const offset = offsetFrom(index, active, count);
          const resting = !spread && offset !== 0;
          return (
            <li
              key={project.id}
              className="hand-slot"
              data-foil={project.foil}
              data-seed={index + 1}
              data-active={(!spread && offset === 0) || undefined}
              data-side={spread || offset === 0 ? undefined : offset > 0 ? "right" : "left"}
              data-away={(!spread && Math.abs(offset) > REACH) || undefined}
              style={
                {
                  "--stock": project.color,
                  "--angle": `${angleOf(offset)}deg`,
                  "--away": Math.abs(offset),
                  zIndex: count - Math.abs(offset),
                  viewTransitionName: `card-${project.id}`,
                } as React.CSSProperties
              }
              onClick={(event) => {
                if (resting) return;
                if ((event.target as Element).closest("a, button")) return;
                turn(project.id, event.currentTarget);
              }}
            >
              <ProjectCard
                project={project}
                resting={resting}
                flipped={flipped === project.id}
                onTurn={() => turn(project.id, list.current?.children[index] ?? null)}
              />
              {resting && (
                <button
                  type="button"
                  className="hand-pick"
                  tabIndex={-1}
                  onClick={() => {
                    flushSync(() => {
                      setFlipped(null);
                      setActive(index);
                    });
                    focusActive();
                  }}
                >
                  <span className="sr-only">Show {project.name}</span>
                </button>
              )}
            </li>
          );
        })}
      </ul>

      <div className="hand-controls">
        {!spread && (
          <div className="hand-steps">
            <button type="button" onClick={() => go(-1)}>
              <ArrowLeft aria-hidden="true" />
              <span className="sr-only">Previous project</span>
            </button>
            <p aria-live="polite">
              <span className="sr-only">{projects[active].name}, </span>
              {active + 1} of {count}
            </p>
            <button type="button" onClick={() => go(1)}>
              <ArrowRight aria-hidden="true" />
              <span className="sr-only">Next project</span>
            </button>
          </div>
        )}
        <button type="button" className="hand-spread" onClick={toggleSpread}>
          {spread ? (
            <GalleryHorizontalEnd aria-hidden="true" />
          ) : (
            <LayoutGrid aria-hidden="true" />
          )}
          {spread ? "Pick up the cards" : `Lay out all ${count}`}
        </button>
      </div>
    </div>
  );
};

export default Hand;
