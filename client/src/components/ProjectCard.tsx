import { Github, Code } from "lucide-react";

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
    <div className="flex gap-4 mb-6" data-testid={`card-project-${title.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex-shrink-0">
        <div className="w-16 h-16 rounded-lg border bg-muted flex items-center justify-center">
          <Code className="w-8 h-8 text-muted-foreground" />
        </div>
      </div>
      <div className="flex-1 min-w-0">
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
              className="text-muted-foreground hover:text-foreground transition-colors ml-1"
              data-testid="link-github-project"
            >
              <Github className="w-4 h-4" />
            </a>
          )}
        </div>
        <p className="text-sm text-foreground leading-relaxed" data-testid="text-description">
          {description.join(" ")}
        </p>
      </div>
    </div>
  );
}
