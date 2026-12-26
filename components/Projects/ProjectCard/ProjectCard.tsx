import SuitMark, { SUIT_NAMES } from "@/components/Suits/SuitMark";
import type { Project } from "@/src/types/ProjectProps";
import { ExternalLink, RotateCw } from "lucide-react";
import Image from "next/image";
import { GithubMark } from "@/components/Icons";

interface ProjectCardProps {
  project: Project;
  /** Lying in the fan behind the active card: visible, not usable. */
  resting: boolean;
  flipped: boolean;
  onTurn: () => void;
}

const ProjectCard: React.FC<ProjectCardProps> = ({
  project,
  resting,
  flipped,
  onTurn,
}) => {
  const long = project.name.length > 18;

  return (
    <article className="card" data-flipped={flipped || undefined} inert={resting}>
      <div className="card-tilt">
        <div className="card-turn">
          <div className="card-face card-front" inert={flipped}>
            <header className="card-head">
              <h3 className="card-name" data-long={long || undefined}>
                {project.name}
              </h3>
              <ul className="card-suits" aria-label="Areas">
                {project.suits.map((suit) => (
                  <li key={suit}>
                    <SuitMark suit={suit} />
                    <span className="sr-only">{SUIT_NAMES[suit]}</span>
                  </li>
                ))}
              </ul>
            </header>
            <div className="card-art">
              <Image
                src={project.imageLink}
                alt={project.imageAlt}
                fill
                sizes="(max-width: 640px) 76vw, 384px"
                style={{ objectPosition: project.imagePosition }}
                draggable={false}
              />
              {project.illustration && (
                <span className="card-art-note">Illustration</span>
              )}
            </div>
            <p className="card-tech">{project.technologies.join(", ")}</p>
            <p className="card-summary">{project.summary}</p>
            <button type="button" className="card-button" data-turn="over" onClick={onTurn}>
              <RotateCw aria-hidden="true" />
              Turn over
            </button>
            <div className="card-foil" aria-hidden="true" />
          </div>

          <div className="card-face card-back" inert={!flipped}>
            <div className="card-panel">
              <h3 className="card-name" data-long={long || undefined}>
                {project.name}
              </h3>
              <p className="card-description">{project.description}</p>
              <div className="card-links">
                {project.demo && (
                  <a href={project.demo} target="_blank" rel="noopener noreferrer">
                    <ExternalLink aria-hidden="true" />
                    Open the live site
                  </a>
                )}
                {project.link ? (
                  <a href={project.link} target="_blank" rel="noopener noreferrer">
                    <GithubMark />
                    View the code
                  </a>
                ) : (
                  <p>The code is private.</p>
                )}
                <button type="button" data-turn="back" onClick={onTurn}>
                  <RotateCw aria-hidden="true" />
                  Turn back
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProjectCard;
