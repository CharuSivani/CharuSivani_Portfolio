import { Briefcase, Calendar } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      title: 'Gen AI Intern',
      company: 'Next Hub Technologies',
      period: 'May 2025 – Jul 2025',
      description:
        'Worked on Generative AI Tools and prompts to build simple automation tasks and AI-based content generation. Gained hands-on experience with LLMs, prompt engineering, and applying GenAI for real-world Problem Solving.',
      color: 'from-blue-500 to-blue-600',
    },
    {
      title: 'Artificial Intelligence Intern',
      company: '1STOP',
      period: 'Feb 2025 – Apr 2025',
      description:
        'Gained strong foundational knowledge in AI & ML concepts including supervised learning, model evaluation, and data preprocessing. Worked with Python, TensorFlow, Keras, Scikit-learn, OpenCV, NumPy, Pandas, and Matplotlib for model development and analysis.',
      color: 'from-green-500 to-green-600',
    },
  ];

  return (
    <section id="experience" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
          Experience
        </h2>

        <div className="max-w-4xl mx-auto space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all border border-gray-100"
            >
              <div className={`h-2 bg-gradient-to-r ${exp.color}`} />
              <div className="p-8">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                      <Briefcase className="text-blue-600" size={24} />
                      {exp.title}
                    </h3>
                    <p className="text-lg text-gray-700 font-semibold mb-3">{exp.company}</p>
                  </div>
                  <div className="mt-4 md:mt-0">
                    <div className="inline-flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-lg">
                      <Calendar size={18} className="text-blue-600" />
                      <span className="text-gray-700 font-medium">{exp.period}</span>
                    </div>
                  </div>
                </div>
                <p className="text-gray-600 leading-relaxed">{exp.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;