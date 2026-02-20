import { Target, Lightbulb, Users, MessageSquare } from 'lucide-react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
          About Me
        </h2>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-blue-50 to-slate-50 rounded-2xl p-8 mb-12 shadow-lg">
            <h3 className="text-2xl font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Target className="text-blue-600" size={28} />
              Career Objective
            </h3>
            <p className="text-gray-700 text-lg leading-relaxed">
              Motivated Computer Science Engineering (AI & ML) graduate seeking an entry-level opportunity to apply
              technical knowledge, analytical thinking, and problem-solving skills in developing innovative solutions.
              Committed to continuous learning and contributing effectively to organizational growth and success.
            </p>
          </div>

          <div>
            <h3 className="text-2xl font-semibold text-gray-900 mb-6">Soft Skills</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {[
                { icon: Lightbulb, label: 'Problem Solving' },
                { icon: Target, label: 'Analytical Thinking' },
                { icon: Users, label: 'Team Collaboration' },
                { icon: MessageSquare, label: 'Communication Skills' },
              ].map((skill, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 p-4 bg-white rounded-lg border border-gray-200 hover:border-blue-400 transition-all hover:shadow-md"
                >
                  <skill.icon className="text-blue-600" size={24} />
                  <span className="text-gray-800 font-medium">{skill.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;