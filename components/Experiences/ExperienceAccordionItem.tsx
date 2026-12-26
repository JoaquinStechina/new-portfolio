import type { ExperienceAccordionItemProps } from "@/src/types/ExperienceProps";
import { AccordionContent, AccordionItem, AccordionTrigger } from "../ui/accordion";

const ExperienceAccordionItem: React.FC<ExperienceAccordionItemProps> = ({
  value,
  experience,
  icon: IconComponent,
  stock,
}) => {
  const { jobs } = experience;
  const first = jobs[jobs.length - 1];
  const last = jobs[0];

  return (
    <AccordionItem
      value={value}
      className="job-card border-b-0"
      style={{ "--job": stock } as React.CSSProperties}
    >
      <AccordionTrigger className="job-trigger">
        <span className="job-logo">
          {IconComponent && <IconComponent width={48} height={48} size={48} />}
        </span>
        <span className="job-company">{experience.company}</span>
        <span className="job-years">
          {first.startYear === (last.endYear ?? "Present")
            ? first.startYear
            : `${first.startYear} - ${last.endYear ?? "Present"}`}
        </span>
      </AccordionTrigger>
      <AccordionContent className="job-body">
        {jobs.map((job) => (
          <div key={job.jobTitle} className="job">
            <div>
              <h4 className="job-title">{job.jobTitle}</h4>
              <p className="job-dates">
                {job.startMonth} {job.startYear} -{" "}
                {job.endMonth && job.endYear
                  ? `${job.endMonth} ${job.endYear}`
                  : "Present"}
              </p>
            </div>
            <div>
              <p className="job-description">{job.description}</p>
              <p className="job-tech">{job.technologies.join(", ")}</p>
            </div>
          </div>
        ))}
      </AccordionContent>
    </AccordionItem>
  );
};

export default ExperienceAccordionItem;
