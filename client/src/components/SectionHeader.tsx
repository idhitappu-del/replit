interface SectionHeaderProps {
  title: string;
  icon: React.ReactNode;
}

export default function SectionHeader({ title, icon }: SectionHeaderProps) {
  return (
    <div className="flex items-center gap-3 mb-12 pb-4 border-b">
      <div className="text-muted-foreground">{icon}</div>
      <h2 className="text-3xl font-bold" data-testid={`heading-${title.toLowerCase()}`}>
        {title}
      </h2>
    </div>
  );
}
