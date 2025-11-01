import VolunteeringSection from "../VolunteeringSection";

export default function VolunteeringSectionExample() {
  return (
    <VolunteeringSection
      title="Student Instructor for K-12 higher education"
      description="Schooled more than 300 kids varying from middle school to high school on how to code. Encouraged them towards computer science."
      details={[
        "JavaScript",
        "Python (pandas, numpy, OpenCV)",
        "C",
        "C++",
        "Data Structures",
      ]}
    />
  );
}
