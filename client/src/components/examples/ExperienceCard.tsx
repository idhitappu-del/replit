import ExperienceCard from "../ExperienceCard";
import companyLogo from "@assets/stock_images/modern_tech_company__ad8e88d7.jpg";

export default function ExperienceCardExample() {
  return (
    <ExperienceCard
      company="SANTA MONICA STUDIOS"
      role="SOFTWARE ENGINEER"
      period="Oct 2021 – Dec 2022"
      location="Los Angeles, CA, US"
      description={[
        "Developed a GPU-driven procedural rendering pipeline that automated asset generation for large-scale environments. Optimized mesh creation using batched draw calls, improving frame rates by 18% and reducing CPU-GPU overhead by 25% in real-time scenes.",
        "Collaborated with the rendering and tools teams to integrate buffer-based scene streaming, increasing environment load speed.",
      ]}
      logoUrl={companyLogo}
    />
  );
}
