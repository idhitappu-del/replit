interface SkillCategory {
  category: string;
  skills: string[];
}

interface SkillsSectionProps {
  categories: SkillCategory[];
}

export default function SkillsSection({ categories }: SkillsSectionProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
      {categories.map((category, index) => (
        <div key={index} data-testid={`category-${category.category.toLowerCase().replace(/\//g, '-')}`}>
          <h3 className="font-semibold text-lg mb-3" data-testid="text-category-name">
            {category.category}
          </h3>
          <div className="text-foreground leading-relaxed" data-testid="text-skills">
            {category.skills.join(" • ")}
          </div>
        </div>
      ))}
    </div>
  );
}
