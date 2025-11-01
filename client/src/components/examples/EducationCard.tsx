import EducationCard from "../EducationCard";
import universityLogo from "@assets/stock_images/university_campus_bu_5eb87b86.jpg";

export default function EducationCardExample() {
  return (
    <EducationCard
      institution="UTD, Dallas"
      degree="MS Computer Science"
      specialization="AI Specialization"
      period="Jan 2018 - Apr 2020"
      location="Dallas, TX"
      logoUrl={universityLogo}
    />
  );
}
