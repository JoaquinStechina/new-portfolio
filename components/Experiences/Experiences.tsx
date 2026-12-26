import experienceData from "./experience.json";
import { Accordion } from "../ui/accordion";
import ExperienceAccordionItem from "./ExperienceAccordionItem";
import { Crosetto, Globant, JPSystems, Rocking, UTN } from "@/components/Icons";
import "./Experiences.css";

type CompanyName = "Crosetto" | "Rocking" | "UTN" | "Globant" | "JPSystems";

const iconMap: Record<CompanyName, React.ComponentType> = {
  Crosetto: Crosetto,
  Rocking: Rocking,
  UTN: UTN,
  Globant: Globant,
  JPSystems: JPSystems,
};

/** Deep card stocks, repeated in order if the list grows. */
const STOCKS = [
  "oklch(0.36 0.105 18)",
  "oklch(0.35 0.085 255)",
  "oklch(0.36 0.07 150)",
  "oklch(0.36 0.085 310)",
];

const Experiences: React.FC = () => {
  return (
    <section
      id="experience"
      className="mx-auto max-w-[84rem] px-3 pb-32 sm:px-10 sm:pb-44"
    >
      <h2 className="px-2 text-[clamp(2.25rem,4.5vw,3.75rem)] sm:px-0">My Experiences</h2>
      <Accordion type="single" collapsible className="mt-10 sm:mt-14" defaultValue="item-0">
        {experienceData.map((experience, i) => (
          <ExperienceAccordionItem
            key={experience.company}
            icon={iconMap[experience.icon as CompanyName]}
            value={`item-${i}`}
            experience={experience}
            stock={STOCKS[i % STOCKS.length]}
          />
        ))}
      </Accordion>
    </section>
  );
};

export default Experiences;
