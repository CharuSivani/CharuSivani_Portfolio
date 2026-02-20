import { Mail, Phone, MapPin, Github, Linkedin } from 'lucide-react';

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-blue-600 to-blue-700">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-white mb-12 text-center">
          Get In Touch
        </h2>

        <div className="max-w-4xl mx-auto">
          <div className="bg-white rounded-2xl shadow-2xl p-8 md:p-12">
            <p className="text-gray-700 text-lg text-center mb-10 leading-relaxed">
              I'm always open to discussing new opportunities, projects, or collaborations.
              Feel free to reach out through any of the channels below.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
              <a
                href="mailto:charusivanig@gmail.com"
                className="flex items-center gap-4 p-6 bg-blue-50 rounded-xl hover:bg-blue-100 transition-all transform hover:scale-105 border border-blue-200"
              >
                <div className="bg-blue-600 p-3 rounded-lg">
                  <Mail className="text-white" size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Email</p>
                  <p className="text-gray-900 font-semibold">charusivanig@gmail.com</p>
                </div>
              </a>

              <a
                href="tel:+919177037788"
                className="flex items-center gap-4 p-6 bg-green-50 rounded-xl hover:bg-green-100 transition-all transform hover:scale-105 border border-green-200"
              >
                <div className="bg-green-600 p-3 rounded-lg">
                  <Phone className="text-white" size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">Phone</p>
                  <p className="text-gray-900 font-semibold">+91 9177037788</p>
                </div>
              </a>

              <a
                href="https://www.linkedin.com/in/guvvala-charu-sivani"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-6 bg-cyan-50 rounded-xl hover:bg-cyan-100 transition-all transform hover:scale-105 border border-cyan-200"
              >
                <div className="bg-cyan-600 p-3 rounded-lg">
                  <Linkedin className="text-white" size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">LinkedIn</p>
                  <p className="text-gray-900 font-semibold">Connect with me</p>
                </div>
              </a>

              <a
                href="https://github.com/charusivanig"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-6 bg-gray-50 rounded-xl hover:bg-gray-100 transition-all transform hover:scale-105 border border-gray-200"
              >
                <div className="bg-gray-800 p-3 rounded-lg">
                  <Github className="text-white" size={24} />
                </div>
                <div>
                  <p className="text-sm text-gray-600 font-medium">GitHub</p>
                  <p className="text-gray-900 font-semibold">View my projects</p>
                </div>
              </a>
            </div>

            <div className="flex items-center justify-center gap-3 text-gray-600 pt-6 border-t border-gray-200">
              <MapPin size={20} className="text-blue-600" />
              <span className="font-medium">Guntu Palle, Andhra Pradesh, India</span>
            </div>
          </div>
        </div>
      </div>

      <footer className="mt-16 text-center text-white">
        <p className="text-lg">
          © 2026 Guvvala Charu Sivani. All rights reserved.
        </p>
      </footer>
    </section>
  );
};

export default Contact;