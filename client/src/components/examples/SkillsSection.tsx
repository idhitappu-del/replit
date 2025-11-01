import SkillsSection from "../SkillsSection";

export default function SkillsSectionExample() {
  return (
    <SkillsSection
      categories={[
        {
          category: "PROGRAMMING",
          skills: [
            "Python",
            "C",
            "C++",
            "Java",
            "Obj C",
            "Flask",
            "Git/Github",
            "HTML",
            "CSS",
            "MySQL",
            "PHP",
            "JavaScript",
            "Nvidia Physx",
            "Nvidia Nsight",
            "OpenGL",
            "Django",
          ],
        },
        {
          category: "AI/ML",
          skills: [
            "NumPy",
            "Pandas",
            "PyTorch",
            "Keras",
            "TensorFlow",
            "scikit-learn",
            "LangChain",
            "Hugging Face",
            "RAG",
            "CrewAI",
            "Nvidia CUDA",
            "Prompt Engineering",
            "ChromaDB",
            "MongoDB",
          ],
        },
      ]}
    />
  );
}
