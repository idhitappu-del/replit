import SectionHeader from "../SectionHeader";
import { Briefcase } from "lucide-react";

export default function SectionHeaderExample() {
  return <SectionHeader title="Experience" icon={<Briefcase className="w-7 h-7" />} />;
}
