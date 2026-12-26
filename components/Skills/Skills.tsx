import {
  Angular,
  CSS,
  Docker,
  Express,
  Figma,
  GithubActions,
  Hibernate,
  HTMLIcon,
  Java,
  Javascript,
  MySQL,
  NextJS,
  NodeJS,
  PostgreSQL,
  Python,
  React,
  SAP,
  Spring,
  Tailwind,
  TanStackQuery,
  Typescript,
  Vitest,
} from "@/components/Icons";
import SuitMark, { SUIT_NAMES } from "@/components/Suits/SuitMark";
import type { Suit } from "@/src/types/ProjectProps";
import type { SVGProps } from "@/src/types/SVGProps";

interface Tech {
  name: string;
  href: string;
  Icon: React.ComponentType<SVGProps>;
  color?: string;
  colorTwo?: string;
}

interface Skill {
  suit: Suit;
  color: string;
  content: string;
  tools: Tech[];
}

const skills: Skill[] = [
  {
    suit: "backend",
    color: "text-backend",
    content:
      "Building APIs with Node.js, Express, Java, and Spring, and connecting them to SAP, WhatsApp, and industrial equipment. Shipped with Docker.",
    tools: [
      { name: "Java", href: "https://www.java.com/en/", Icon: Java },
      { name: "Spring Boot", href: "https://spring.io/projects/spring-boot", Icon: Spring },
      { name: "Hibernate", href: "https://hibernate.org/orm/", Icon: Hibernate },
      { name: "NodeJS", href: "https://nodejs.org/en", Icon: NodeJS },
      { name: "Express", href: "https://expressjs.com/", Icon: Express },
      { name: "Python", href: "https://www.python.org/", Icon: Python },
      { name: "MySQL", href: "https://www.mysql.com/", Icon: MySQL, color: "#9cc4dc", colorTwo: "#4fb3cc" },
      { name: "PostgreSQL", href: "https://www.postgresql.org/", Icon: PostgreSQL, color: "#7c9cf0" },
      { name: "SAP APIs", href: "https://developers.sap.com/", Icon: SAP },
      { name: "Docker", href: "https://www.docker.com/", Icon: Docker },
      { name: "GitHub Actions", href: "https://github.com/features/actions", Icon: GithubActions },
    ],
  },
  {
    suit: "frontend",
    color: "text-frontend",
    content:
      "Passionate about UI/UX. Over 3 years of development experience in HTML, CSS, JS, React and NextJS frameworks.",
    tools: [
      { name: "React", href: "https://react.dev", Icon: React },
      { name: "Next.js", href: "https://nextjs.org/", Icon: NextJS, color: "#ffffff" },
      { name: "Angular", href: "https://angular.dev/", Icon: Angular },
      {
        name: "TypeScript",
        href: "https://www.typescriptlang.org/",
        Icon: Typescript,
      },
      {
        name: "JavaScript",
        href: "https://ecma-international.org/publications-and-standards/standards/ecma-262/",
        Icon: Javascript,
      },
      { name: "HTML5", href: "https://html.spec.whatwg.org/", Icon: HTMLIcon },
      { name: "TanStack Query", href: "https://tanstack.com/query", Icon: TanStackQuery },
      { name: "Vitest", href: "https://vitest.dev/", Icon: Vitest, color: "#8bc34a" },
    ],
  },
  {
    suit: "design",
    color: "text-design",
    content:
      "Skilled in creating and designing high-end visuals and animations with CSS3 and Tailwind.",
    tools: [
      { name: "CSS3", href: "https://w3.org/TR/CSS/#css", Icon: CSS, color: "#4aa8ee" },
      { name: "Tailwind CSS", href: "https://tailwindcss.com/", Icon: Tailwind },
      { name: "Figma", href: "https://www.figma.com/", Icon: Figma },
    ],
  },
];

const Skills: React.FC = () => {
  return (
    <section id="skills" className="mx-auto max-w-[84rem] px-5 pb-32 sm:px-10 sm:pb-44">
      <h2 className="text-[clamp(2.25rem,4.5vw,3.75rem)]">My Expertise</h2>
      <p className="mt-3 max-w-[46ch] text-lg text-muted-foreground">
        Every card carries one or more of these three marks.
      </p>

      <div className="mt-14 space-y-20 sm:mt-20 sm:space-y-28">
        {skills.map(({ suit, color, content, tools }) => (
          <div
            key={suit}
            className="grid gap-x-12 gap-y-6 lg:grid-cols-2 lg:items-center"
          >
            <h3
              className={`${color} flex items-center gap-[0.22em] text-[clamp(3rem,12vw,6rem)] sm:text-[min(6.6vw,6rem)] leading-[0.9]`}
            >
              <SuitMark suit={suit} className="size-[0.8em] shrink-0" />
              {SUIT_NAMES[suit]}
            </h3>
            <div>
              <p className="max-w-[44ch] text-lg text-pretty sm:text-xl sm:leading-relaxed">
                {content}
              </p>
              <ul className="mt-6 flex flex-wrap gap-2.5">
                {tools.map(({ name, href, Icon, ...tint }) => (
                  <li key={name}>
                    <a
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-12 items-center gap-2.5 rounded-xl bg-felt py-2 pr-4 pl-3 font-medium transition-colors hover:bg-felt-raised"
                    >
                      <Icon width={26} height={26} {...tint} />
                      {name}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
export default Skills;
