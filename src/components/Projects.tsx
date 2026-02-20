import { Folder, ExternalLink } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: 'Text Classification with TensorFlow',
      description:
        'Developed and implemented a machine learning model to classify text data into predefined categories. Applied deep learning techniques to preprocess text data and improve classification performance.',
      tags: ['TensorFlow', 'NLP', 'Deep Learning', 'Python'],
    },
    {
      title: 'Pet Face Classification (CNN Model)',
      description:
        'Built a Convolutional Neural Network (CNN) to classify pet images such as dogs and cats. Performed image preprocessing and model optimization to enhance prediction accuracy.',
      tags: ['CNN', 'Computer Vision', 'TensorFlow', 'Python'],
    },
    {
      title: 'Federated Learning with Differential Privacy',
      description:
        'Designed a privacy-preserving federated learning framework enabling collaborative model training without sharing raw data. Integrated differential privacy techniques to ensure secure and decentralized model updates.',
      tags: ['Federated Learning', 'Privacy', 'Machine Learning', 'Python'],
    },
    {
      title: 'Latent Space Representation using Autoencoders & VAEs',
      description:
        'Implemented Autoencoders and Variational Autoencoders to learn compressed latent representations of data. Improved feature extraction and dimensionality reduction for efficient model performance.',
      tags: ['Autoencoders', 'VAE', 'Deep Learning', 'TensorFlow'],
    },
  ];

  return (
    <section id="projects" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-gray-900 mb-12 text-center">
          Projects
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {projects.map((project, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-all transform hover:scale-[1.02] border border-gray-100"
            >
              <div className="bg-gradient-to-br from-blue-500 to-blue-600 p-6">
                <div className="flex items-center gap-3 mb-2">
                  <Folder className="text-white" size={28} />
                  <ExternalLink className="text-white ml-auto" size={20} />
                </div>
                <h3 className="text-xl font-bold text-white">{project.title}</h3>
              </div>
              <div className="p-6">
                <p className="text-gray-600 leading-relaxed mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIndex) => (
                    <span
                      key={tagIndex}
                      className="px-3 py-1 bg-blue-50 text-blue-700 rounded-lg text-sm font-medium border border-blue-200"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;