import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

interface EducationCardProps {
  institution: string;
  degree: string;
  specialization?: string;
  period: string;
  location: string;
  logoUrl: string;
  coursework?: string[];
}

export default function EducationCard({
  institution,
  degree,
  specialization,
  period,
  location,
  logoUrl,
  coursework,
}: EducationCardProps) {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <div className="flex gap-4 p-4 rounded-lg border bg-card hover-elevate transition-all" data-testid={`card-education-${institution.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex-shrink-0">
        <div className="w-16 h-16 rounded-lg border bg-background flex items-center justify-center overflow-hidden shadow-sm">
          <img
            src={logoUrl}
            alt={`${institution} logo`}
            className="w-full h-full object-cover"
            data-testid={`img-logo-${institution.toLowerCase().replace(/\s+/g, '-')}`}
          />
        </div>
      </div>
      <div className="flex-1 min-w-0">
        <h3 className="text-lg font-semibold mb-0.5" data-testid="text-institution">
          {institution}
        </h3>
        <div className="text-sm font-medium text-foreground mb-0.5" data-testid="text-degree">
          {degree}
          {specialization && (
            <span className="text-muted-foreground"> ({specialization})</span>
          )}
        </div>
        <div className="text-xs text-muted-foreground mb-2">
          {period} | {location}
        </div>
        {coursework && coursework.length > 0 && (
          <>
            <button
              onClick={() => setIsExpanded(!isExpanded)}
              className="text-sm text-primary hover:underline flex items-center gap-1 mt-2"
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
              <div className="mt-3 text-sm text-foreground" data-testid="text-coursework">
                <div className="font-medium mb-2">Relevant Coursework:</div>
                <ul className="space-y-1">
                  {coursework.map((course, index) => (
                    <li key={index} className="pl-4 relative before:content-['•'] before:absolute before:left-0 before:text-muted-foreground">
                      {course}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
