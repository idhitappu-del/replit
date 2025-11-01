import { Github } from "lucide-react";

interface ProjectCardProps {
  title: string;
  technologies?: string;
  description: string[];
  githubUrl?: string;
}

export default function ProjectCard({
  title,
  technologies,
  description,
  githubUrl,
}: ProjectCardProps) {
  return (
    <div className="mb-8" data-testid={`card-project-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex items-center gap-2 mb-2">
        <h3 className="text-lg font-semibold" data-testid="text-project-title">
          {title}
        </h3>
        {technologies && (
          <span className="text-sm text-muted-foreground" data-testid="text-technologies">
            | {technologies}
          </span>
        )}
        {githubUrl && (
          <a
            href={githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="ml-auto text-muted-foreground hover:text-foreground transition-colors"
            data-testid="link-github-project"
          >
            <Github className="w-4 h-4" />
          </a>
        )}
      </div>
      <ul className="space-y-2">
        {description.map((item, index) => (
          <li
            key={index}
            className="text-foreground leading-relaxed pl-6 relative before:content-['•'] before:absolute before:left-0 before:text-muted-foreground"
            data-testid={`text-project-description-${index}`}
          >
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
