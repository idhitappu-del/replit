import ProfileHeader from "@/components/ProfileHeader";
import SectionHeader from "@/components/SectionHeader";
import ExperienceCard from "@/components/ExperienceCard";
import EducationCard from "@/components/EducationCard";
import ProjectCard from "@/components/ProjectCard";
import SkillsSection from "@/components/SkillsSection";
import VolunteeringSection from "@/components/VolunteeringSection";
import { Briefcase, GraduationCap, Code, Wrench, Heart } from "lucide-react";

import profileImage from "@assets/stock_images/professional_softwar_655ff4b4.jpg";
import goldenLogo from "@assets/stock_images/modern_tech_company__ad8e88d7.jpg";
import santaMonicaLogo from "@assets/stock_images/modern_tech_company__970bb0a5.jpg";
import bungieLogo from "@assets/stock_images/modern_tech_company__23d27ee0.jpg";
import bmtcLogo from "@assets/stock_images/modern_tech_company__d9f3f2d1.jpg";
import utdLogo from "@assets/stock_images/university_campus_bu_5eb87b86.jpg";
import gitamLogo from "@assets/stock_images/university_campus_bu_ecfdb160.jpg";

export default function Portfolio() {
  return (
    <div className="min-h-screen bg-background">
      <div className="max-w-5xl mx-auto px-6 py-6">
        <ProfileHeader
          name="Goutham Kumar Punati"
          email="goutham2547@gmail.com"
          phone="+91-8893889455"
          githubUrl="https://github.com"
          linkedinUrl="https://linkedin.com"
          summary="Software engineer with a background in game development, AI/ML, system optimization, and user-centric design, experienced in building GPU-driven rendering systems and intelligent agents. Adept at collaborating across teams to deliver scalable solutions under strict timeline."
          imageUrl={profileImage}
        />

        <section className="mt-16">
          <SectionHeader
            title="Experience"
            icon={<Briefcase className="w-6 h-6" />}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <ExperienceCard
              company="GOLDEN"
              role="SOFTWARE ENGINEER"
              period="Jan 2023 – Present"
              location="Hyderabad, India"
              description={[
                "Designed wireframes, prototypes, and responsive web/mobile layouts using Figma, improving user satisfaction metrics by 20%.",
                "Collaborated with engineering teams to implement Figma designs, enhancing alignment between design and development.",
              ]}
              logoUrl={goldenLogo}
            />
            <ExperienceCard
              company="SANTA MONICA STUDIOS"
              role="SOFTWARE ENGINEER"
              period="Oct 2021 – Dec 2022"
              location="Los Angeles, CA, US"
              description={[
                "Developed a GPU-driven procedural rendering pipeline that automated asset generation for large-scale environments. Optimized mesh creation using batched draw calls, improving frame rates by 18% and reducing CPU-GPU overhead by 25% in real-time scenes.",
                "Collaborated with the rendering and tools teams to integrate buffer-based scene streaming, increasing environment load speed.",
              ]}
              logoUrl={santaMonicaLogo}
            />
            <ExperienceCard
              company="BUNGIE INC"
              role="SOFTWARE ENGINEER"
              period="Apr 2020 – Sep 2021"
              location="Bellevue, WA, US"
              description={[
                "Used convolutional neural networks and map analysis to create a Non Playable Character that tracks players and counters their actions.",
                "Implemented a raycasting system using Nvidia PhysX that increased the hit detection of players that have high server ping by 9.3%.",
              ]}
              logoUrl={bungieLogo}
            />
            <ExperienceCard
              company="BMTC"
              role="INTERN"
              period="May 2016 – Aug 2016"
              location="Bengaluru, India"
              description={[
                "Worked on their product called FMS (Fleet Management System)",
                "Developed specialized functions using JavaScript that decreased the website page load by nearly 10 ms.",
                "Created scripts to automate common tasks and increase productivity.",
              ]}
              logoUrl={bmtcLogo}
            />
          </div>
        </section>

        <section className="mt-16">
          <SectionHeader
            title="Education"
            icon={<GraduationCap className="w-6 h-6" />}
          />
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <EducationCard
              institution="UTD, Dallas"
              degree="MS Computer Science"
              specialization="AI Specialization"
              period="Jan 2018 - Apr 2020"
              location="Dallas, TX"
              logoUrl={utdLogo}
              coursework={[
                "Machine Learning",
                "Natural Language Processing",
                "Computer Vision",
                "Deep Learning",
                "Big Data Analytics",
              ]}
            />
            <EducationCard
              institution="GITAM, Bengaluru"
              degree="B.Tech Computer Science"
              period="Aug 2013 - April 2017"
              location="Bengaluru, India"
              logoUrl={gitamLogo}
              coursework={[
                "Data Structures and Algorithms",
                "Operating Systems",
                "Database Management Systems",
                "Computer Networks",
                "Software Engineering",
              ]}
            />
          </div>
        </section>

        <section className="mt-16">
          <SectionHeader
            title="Projects"
            icon={<Code className="w-6 h-6" />}
          />
          <ProjectCard
            title="PREDICTION OF FAULTY WATER PUMPS"
            description={[
              "Performed pre-processing on the dataset obtained from drivendata.org with the help of correlation graphs and techniques such as KNN imputation.",
              "Parameter tuning for several models was done using GridSearchCV.",
              "10 classifiers were trained and tested after cross validation among which Gradient Boosting and Random Forest performed the best with accuracies of 77.78%, 78.59% respectively.",
            ]}
            githubUrl="https://github.com"
          />
          <ProjectCard
            title="MUSIC GENRE CLASSIFICATION"
            technologies="MFCC, KNN"
            description={[
              "Developed a classifier that classifies audio to predict its genre. Since the audio signals change we divide them into smaller frame of about 20-40 ms. To eliminate the noise we use Discrete Cosine Transform.",
              "Using KNN we get 70% accuracy.",
            ]}
            githubUrl="https://github.com"
          />
          <ProjectCard
            title="YELP DATASET ANALYSIS"
            technologies="SCALA, SPARK MLLIB"
            description={[
              "Used spark MLlib library to train and test models that perform sentiment analysis on user reviews.",
              "Performed topic modelling on the dataset using LDA clustering algorithm to find the word trends for the highest and least rated restaurant in each cuisine.",
            ]}
            githubUrl="https://github.com"
          />
        </section>

        <section className="mt-16">
          <SectionHeader
            title="Skills"
            icon={<Wrench className="w-6 h-6" />}
          />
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
        </section>

        <section className="mt-16">
          <SectionHeader
            title="Volunteering"
            icon={<Heart className="w-6 h-6" />}
          />
          <VolunteeringSection
            title="Student Instructor for K-12 higher education"
            description="Schooled more than 300 kids varying from middle school to high school on how to code. Encouraged them towards computer science. Taught them JavaScript, Python (pandas, numpy, OpenCV), C, C++, Data Structures."
            details={[]}
          />
        </section>

        <section className="mt-16 pb-12">
          <div className="border-t pt-6 text-center text-sm text-muted-foreground">
            <p>© 2025 Goutham Kumar Punati. All rights reserved.</p>
          </div>
        </section>
      </div>
    </div>
  );
}
