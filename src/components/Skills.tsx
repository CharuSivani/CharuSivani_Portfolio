import { Code, Database, Brain, BarChart, Wrench } from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      icon: Code,
      title: 'Programming',
      skills: ['Python', 'SQL'],
      color: 'blue',
    },
    {
      icon: BarChart,
      title: 'Data Analysis',
      skills: ['Pandas', 'NumPy', 'Data Cleaning', 'EDA', 'Feature Engineering'],
      color: 'green',
    },
    {
      icon: Brain,
      title: 'Machine Learning/AI',
      skills: [
        'Supervised & Unsupervised Learning',
        'Model Training and Evaluation',
        'ANN',
        'CNN',
        'TensorFlow',
      ],
      color: 'purple',
    },
    {
      icon: BarChart,
      title: 'Visualization & BI',
      skills: ['Matplotlib', 'Seaborn', 'Power BI', 'Excel'],
      color: 'orange',
    },
    {
      icon: Database,
      title: 'Databases',
      skills: ['MySQL', 'MongoDB'],
      color: 'red',
    },
    {
      icon: Wrench,
      title: 'Tools',
      skills: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook'],
      color: 'cyan',
    },
  ];

  const colorMap: Record<string, string> = {
    blue: 'bg-blue-50 border-blue-200 text-blue-700',
    green: 'bg-green-50 border-green-200 text-green-700',
    purple: 'bg-violet-50 border-violet-200 text-violet-700',
    orange: 'bg-orange-50 border-orange-200 text-orange-700',
    red: 'bg-rose-50 border-rose-200 text-rose-700',
    cyan: 'bg-cyan-50 border-cyan-200 text-cyan-700',
  };

  const iconColorMap: Record<string, string> = {
    blue: 'text-blue-600',
    green: 'text-green-600',
    purple: 'text-violet-600',
    orange: 'text-orange-600',
    red: 'text-rose-600',
    cyan: 'text-cyan-600',
  };

  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
          Technical Skills
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all transform hover:scale-[1.02]"
            >
              <div className="flex items-center gap-3 mb-4">
                <category.icon className={iconColorMap[category.color]} size={28} />
                <h3 className="text-xl font-bold text-gray-900">{category.title}</h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, skillIndex) => (
                  <span
                    key={skillIndex}
                    className={`px-3 py-1 rounded-lg border text-sm font-medium ${
                      colorMap[category.color]
                    }`}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;