"use client";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { GithubMark, InstagramMark, LinkedinMark } from "@/components/Icons";

const SECTIONS = [
  { href: "#projects", label: "Projects" },
  { href: "#skills", label: "Expertise" },
  { href: "#experience", label: "Experience" },
  { href: "#contact", label: "Contact" },
];

export const SOCIALS = [
  { href: "https://github.com/JoaquinStechina", label: "GitHub", Icon: GithubMark },
  { href: "https://www.linkedin.com/in/joaquinstechina/", label: "LinkedIn", Icon: LinkedinMark },
  { href: "https://www.instagram.com/joaquin_stechina", label: "Instagram", Icon: InstagramMark },
];

const TopBar: React.FC = () => {
  const [open, setOpen] = useState(false);

  return (
    <div
      className="sticky top-0 z-50 bg-background"
      style={{ viewTransitionName: "top-bar" }}
    >
      <div className="mx-auto flex h-[4.25rem] max-w-[92rem] items-center gap-2 px-4 max-[22rem]:gap-1 max-[22rem]:px-2 sm:px-10">
        <button
          type="button"
          className="-ml-2 grid size-11 max-[22rem]:ml-0 cursor-pointer place-items-center rounded-xl hover:bg-felt-raised lg:hidden"
          aria-expanded={open}
          aria-controls="sections"
          onClick={() => setOpen(!open)}
        >
          {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          <span className="sr-only">Sections</span>
        </button>

        <nav
          id="sections"
          aria-label="Sections"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full flex-col bg-felt px-4 py-3 shadow-[0_24px_32px_-12px_oklch(0.05_0.02_8/80%)] lg:static lg:flex lg:flex-row lg:gap-1 lg:bg-transparent lg:p-0 lg:shadow-none`}
        >
          {SECTIONS.map(({ href, label }) => (
            <a
              key={href}
              href={href}
              onClick={() => setOpen(false)}
              className="flex h-12 items-center rounded-xl px-3 font-medium hover:bg-felt-raised lg:h-11 lg:first:-ml-3"
            >
              {label}
            </a>
          ))}
        </nav>

        <ul className="ml-auto flex items-center sm:gap-1">
          {SOCIALS.map(({ href, label, Icon }) => (
            <li key={href}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="grid size-11 place-items-center rounded-xl hover:bg-felt-raised max-[22rem]:w-9"
              >
                <Icon className="size-[1.375rem]" />
                <span className="sr-only">{label}</span>
              </a>
            </li>
          ))}
        </ul>
        <a
          href="#contact"
          className="flex h-11 items-center rounded-xl bg-primary px-4 font-medium whitespace-nowrap text-ink max-[22rem]:px-3 transition-colors hover:bg-[oklch(0.88_0.14_80)] sm:px-5"
        >
          <span className="max-[26rem]:hidden">Send me a message</span>
          <span className="min-[26rem]:hidden">Message me</span>
        </a>
      </div>
    </div>
  );
};

export default TopBar;
