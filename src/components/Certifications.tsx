import { Award } from 'lucide-react';

const Certifications = () => {
  const certifications = [
    { title: 'GenAI', issuer: 'NextHub Technologies' },
    { title: 'Artificial Intelligence', issuer: '1STOP' },
    { title: 'SQL Course', issuer: 'PrepInsta' },
    { title: 'Python & HTML Course', issuer: 'PrepInsta' },
    { title: 'Digital Circuits', issuer: 'NPTEL (IIT Kharagpur)' },
    { title: 'Power BI & Prompt Engineering Workshop', issuer: '' },
    { title: 'Paper Presentation – Artificial Intelligence vs Humans', issuer: 'GITAMW NEXUS 2024' },
    { title: 'Bharatiya Antariksha Hackathon', issuer: 'ISRO' },
  ];

  return (
    <section id="certifications" className="py-20 bg-gradient-to-br from-slate-50 to-blue-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
          Certifications
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all transform hover:scale-[1.02] border border-gray-100"
            >
              <div className="flex items-start gap-3">
                <div className="bg-blue-50 p-3 rounded-lg">
                  <Award className="text-blue-600" size={24} />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900 mb-2">{cert.title}</h3>
                  {cert.issuer && <p className="text-gray-600 text-sm">{cert.issuer}</p>}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;