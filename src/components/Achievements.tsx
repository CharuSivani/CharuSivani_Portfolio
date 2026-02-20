import { Trophy, Star } from 'lucide-react';

const Achievements = () => {
  return (
    <section id="achievements" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
          Achievements
        </h2>

        <div className="max-w-4xl mx-auto">
          <div className="bg-gradient-to-br from-blue-50 to-slate-50 rounded-2xl shadow-xl overflow-hidden border border-blue-100">
            <div className="bg-gradient-to-r from-blue-500 to-blue-600 p-6">
              <div className="flex items-center gap-3">
                <Trophy className="text-white" size={32} />
                <h3 className="text-2xl font-bold text-white">Resource Person</h3>
              </div>
            </div>
            <div className="p-8">
              <div className="flex items-start gap-4">
                <div className="bg-blue-100 p-3 rounded-full flex-shrink-0">
                  <Star className="text-blue-600" size={24} />
                </div>
                <div>
                  <h4 className="text-xl font-semibold text-gray-900 mb-3">
                    Workshop on ChatGPT Prompt Engineering
                  </h4>
                  <p className="text-gray-700 leading-relaxed">
                    Served as a Resource Person for a Workshop on ChatGPT Prompt Engineering, delivering hands-on
                    training and guiding participants in effective prompt creation and AI-based problem solving.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Achievements;