import Hand from "./Hand";
import projectsData from "./projects.json";
import type { Project } from "@/src/types/ProjectProps";

const projects = projectsData as Project[];

const Projects: React.FC = () => (
  <section id="projects" className="overflow-x-clip pb-40 sm:pb-52">
    <h2 className="sr-only">My Projects</h2>
    <Hand projects={projects} />
  </section>
);

export default Projects;
