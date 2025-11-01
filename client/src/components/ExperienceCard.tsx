import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

interface ExperienceCardProps {
  company: string;
  role: string;
  period: string;
  location: string;
  description: string[];
  logoUrl: string;
}

export default function ExperienceCard({
  company,
  role,
  period,
  location,
  description,
  logoUrl,
}: ExperienceCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="flex gap-4 p-4 rounded-lg border bg-card hover-elevate transition-all" data-testid={`card-experience-${company.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex-shrink-0">
        <div className="w-16 h-16 rounded-lg border bg-background flex items-center justify-center overflow-hidden shadow-sm">
          <img
            src={logoUrl}
            alt={`${company} logo`}
            className="w-full h-full object-cover"
            data-testid={`img-logo-${company.toLowerCase().replace(/\s+/g, '-')}`}
          />
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="text-lg font-semibold mb-0.5" data-testid="text-company">
          {company}
        </h3>
        <div className="text-sm font-medium text-muted-foreground mb-0.5" data-testid="text-role">
          {role}
        </div>
        <div className="text-xs text-muted-foreground mb-2">
          {period} | {location}
        </div>
        {description && description.length > 0 && (
          <>
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-sm text-primary hover:underline flex items-center gap-1"
              data-testid="button-read-more"
            >
              {isExpanded ? (
                <>
                  Show less <ChevronUp className="w-4 h-4" />
                </>
              ) : (
                <>
                  Read more <ChevronDown className="w-4 h-4" />
                </>
              )}
            </button>
            {isExpanded && (
              <ul className="space-y-1.5 mt-3" data-testid="text-description">
                {description.map((item, index) => (
                  <li
                    key={index}
                    className="text-sm text-foreground leading-relaxed pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-muted-foreground"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            )}
          </>
        )}
      </div>
    </div>
  );
}
