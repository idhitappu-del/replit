import ProjectCard from "../ProjectCard";

export default function ProjectCardExample() {
  return (
    <ProjectCard
      title="PREDICTION OF FAULTY WATER PUMPS"
      description={[
        "Performed pre-processing on the dataset obtained from drivendata.org with the help of correlation graphs and techniques such as KNN imputation.",
        "Parameter tuning for several models was done using GridSearchCV.",
        "10 classifiers were trained and tested after cross validation among which Gradient Boosting and Random Forest performed the best with accuracies of 77.78%, 78.59% respectively.",
      ]}
      githubUrl="https://github.com"
    />
  );
}
