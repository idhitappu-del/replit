interface EducationCardProps {
  institution: string;
  degree: string;
  specialization?: string;
  period: string;
  location: string;
  logoUrl: string;
}

export default function EducationCard({
  institution,
  degree,
  specialization,
  period,
  location,
  logoUrl,
}: EducationCardProps) {
  return (
    <div className="flex gap-6 mb-10" data-testid={`card-education-${institution.toLowerCase().replace(/\s+/g, '-')}`}>
      <div className="flex-shrink-0">
        <img
          src={logoUrl}
          alt={`${institution} logo`}
          className="w-20 h-20 rounded-md object-cover"
          data-testid={`img-logo-${institution.toLowerCase().replace(/\s+/g, '-')}`}
        />
      </div>
      <div className="flex-1">
        <h3 className="text-xl font-semibold mb-1" data-testid="text-institution">
          {institution}
        </h3>
        <div className="text-lg font-medium text-foreground mb-1" data-testid="text-degree">
          {degree}
          {specialization && (
            <span className="text-muted-foreground"> ({specialization})</span>
          )}
        </div>
        <div className="text-sm text-muted-foreground">
          {period} | {location}
        </div>
      </div>
    </div>
  );
}
