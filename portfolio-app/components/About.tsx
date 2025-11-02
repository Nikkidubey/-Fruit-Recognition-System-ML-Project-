export default function About() {
  const skills = [
    "Python",
    "Machine Learning",
    "TensorFlow",
    "React",
    "Next.js",
    "Node.js",
    "Data Analysis",
    "SQL",
    "Pandas",
    "Scikit-learn",
    "Deep Learning",
    "NLP"
  ];

  return (
    <section id="about" className="py-20 bg-white dark:bg-gray-900">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 text-gray-900 dark:text-white">
          About Me
        </h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              I'm a passionate developer and aspiring data scientist with a strong interest in artificial intelligence
              and machine learning. I love building projects that solve real-world problems and create meaningful impact.
            </p>

            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              Currently, I'm focused on developing my skills in full-stack development, data science, and AI/ML.
              I enjoy learning new technologies and applying them to create innovative solutions.
            </p>

            <p className="text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              When I'm not coding, you can find me exploring new datasets, contributing to open-source projects,
              or learning about the latest advancements in AI.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
              Skills & Technologies
            </h3>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="px-4 py-2 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 rounded-full text-sm font-medium hover:scale-105 transition-transform cursor-default"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
