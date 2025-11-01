interface VolunteeringSectionProps {
  title: string;
  description: string;
  details: string[];
}

export default function VolunteeringSection({
  title,
  description,
  details,
}: VolunteeringSectionProps) {
  return (
    <div>
      <h3 className="text-lg font-semibold mb-2" data-testid="text-volunteering-title">
        {title}
      </h3>
      <p className="text-sm text-foreground mb-3 leading-relaxed" data-testid="text-volunteering-description">
        {description}
      </p>
      <div className="text-sm text-muted-foreground" data-testid="text-volunteering-details">
        {details.join(" • ")}
      </div>
    </div>
  );
}
