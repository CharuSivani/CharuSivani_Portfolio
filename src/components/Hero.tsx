import { Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 to-blue-50 pt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <div className="mb-8">
            <div className="w-32 h-32 mx-auto bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center text-white text-4xl font-bold shadow-xl">
              GCS
            </div>
          </div>

          <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-4">
            Guvvala Charu Sivani
          </h1>

          <p className="text-xl md:text-2xl text-gray-600 mb-8">
            AI & ML Engineer | Data Science Enthusiast
          </p>

          <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            Computer Science Engineering graduate specializing in Artificial Intelligence and Machine Learning.
            Passionate about developing innovative solutions and contributing to organizational growth.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-10">
            <a
              href="mailto:charusivanig@gmail.com"
              className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all transform hover:scale-105 shadow-lg"
            >
              <Mail size={20} />
              Email Me
            </a>
            <a
              href="https://www.linkedin.com/in/guvvala-charu-sivani"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-white text-gray-900 rounded-lg hover:bg-gray-50 transition-all transform hover:scale-105 shadow-lg border border-gray-200"
            >
              <Linkedin size={20} />
              LinkedIn
            </a>
            <a
              href="https://github.com/charusivanig"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-6 py-3 bg-white text-gray-900 rounded-lg hover:bg-gray-50 transition-all transform hover:scale-105 shadow-lg border border-gray-200"
            >
              <Github size={20} />
              GitHub
            </a>
          </div>

          <div className="flex flex-wrap justify-center gap-6 text-gray-600">
            <div className="flex items-center gap-2">
              <Phone size={18} />
              <span>+91 9177037788</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={18} />
              <span>Andhra Pradesh, India</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;