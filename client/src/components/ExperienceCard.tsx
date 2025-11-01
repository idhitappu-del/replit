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
  return (
    <div className="flex gap-6 mb-12" data-testid={`card-experience-${company.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex-shrink-0">
        <img
          src={logoUrl}
          alt={`${company} logo`}
          className="w-16 h-16 rounded-md object-cover"
          data-testid={`img-logo-${company.toLowerCase().replace(/\s+/g, '-')}`}
        />
      </div>
      <div className="flex-1">
        <h3 className="text-xl font-semibold mb-1" data-testid="text-company">
          {company}
        </h3>
        <div className="text-lg font-medium text-muted-foreground mb-1" data-testid="text-role">
          {role}
        </div>
        <div className="text-sm text-muted-foreground mb-4">
          {period} | {location}
        </div>
        <ul className="space-y-2">
          {description.map((item, index) => (
            <li
              key={index}
              className="text-foreground leading-relaxed pl-6 relative before:content-['•'] before:absolute before:left-0 before:text-muted-foreground"
              data-testid={`text-description-${index}`}
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
