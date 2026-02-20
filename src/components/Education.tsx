import { GraduationCap, Calendar } from 'lucide-react';

const Education = () => {
  const education = [
    {
      degree: 'B. Tech - Computer Science Engineering (AI & ML)',
      institution: 'Gouthami Institute of Technology, Andhra Pradesh',
      period: '2022-2026',
      cgpa: '8.2/10',
      color: 'from-blue-500 to-blue-600',
    },
    {
      degree: 'Intermediate (MPC)',
      institution: 'Vagdevi Junior College, Andhra Pradesh',
      period: '2020-2022',
      cgpa: '8.6/10',
      color: 'from-green-500 to-green-600',
    },
    {
      degree: 'SSC',
      institution: 'AP Model School, Andhra Pradesh',
      period: '2019-2020',
      cgpa: '9.3/10',
      color: 'from-orange-500 to-orange-600',
    },
  ];

  return (
    <section id="education" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
          Education
        </h2>

        <div className="max-w-4xl mx-auto space-y-6">
          {education.map((edu, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:scale-[1.02]"
            >
              <div className={`h-2 bg-gradient-to-r ${edu.color}`} />
              <div className="p-6">
                <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-2 flex items-center gap-2">
                      <GraduationCap className="text-blue-600" size={24} />
                      {edu.degree}
                    </h3>
                    <p className="text-gray-600 mb-2">{edu.institution}</p>
                  </div>
                  <div className="mt-4 md:mt-0">
                    <div className="inline-flex items-center gap-2 bg-blue-50 px-4 py-2 rounded-lg">
                      <Calendar size={18} className="text-blue-600" />
                      <span className="text-gray-700 font-medium">{edu.period}</span>
                    </div>
                  </div>
                </div>
                <div className="inline-flex items-center gap-2 bg-green-50 px-4 py-2 rounded-lg">
                  <span className="text-gray-700 font-semibold">CGPA:</span>
                  <span className="text-green-700 font-bold">{edu.cgpa}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;