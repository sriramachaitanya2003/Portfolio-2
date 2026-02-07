import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github, Lightbulb, Sparkles } from 'lucide-react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';

const Projects = () => {
  const projects = [
    {
      title: 'EverCalm – Daily Well-Being Monitoring Platform',
      description: 'Privacy-first web platform enabling daily well-being check-ins for individuals living independently with layered reminder and escalation system, automated email notifications, and guardian alerts.',
      tech: ['React.js', 'Node.js', 'Express', 'PostgreSQL', 'SendGrid'],
      color: 'from-emerald-500/30 to-teal-500/30',
      border: 'border-emerald-500/50',
      highlight: true,
      isOriginal: true,
    },
    {
      title: 'University Entrance Examination Website',
      description: 'Developed a dynamic and user-friendly website to facilitate entrance examination processes, including college showcasing, user login, and secure payment gateway integration.',
      tech: ['HTML', 'CSS', 'JavaScript', 'NodeJS', 'MongoDB'],
      color: 'from-blue-500/20 to-cyan-500/20',
      border: 'border-blue-500/30',
    },
    {
      title: 'Vehicle Rental System',
      description: 'Built a comprehensive Vehicle Rental System managing user registrations, rental transactions, and vendor integrations with automated car availability updates.',
      tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'MySQL'],
      color: 'from-purple-500/20 to-pink-500/20',
      border: 'border-purple-500/30',
    },
    {
      title: 'Phishing Attack Simulation & Detection',
      description: 'Developed a phishing attack simulation system with a Chrome extension (PhishTor) using Random Forest ML model to identify malicious websites in real-time.',
      tech: ['Python', 'Machine Learning', 'Kali Linux', 'Chrome Extension'],
      color: 'from-red-500/20 to-orange-500/20',
      border: 'border-red-500/30',
    },
    {
      title: 'Exploratory Data Analysis Tool',
      description: 'Interactive web application streamlining EDA processes with dynamic visualizations including histograms, scatter plots, box plots, heatmaps, and pivot charts.',
      tech: ['Python', 'Streamlit', 'Pandas', 'NumPy', 'Plotly'],
      color: 'from-green-500/20 to-teal-500/20',
      border: 'border-green-500/30',
    },
    {
      title: 'Plant Leaf Disease Detection System',
      description: 'CNN model achieving 92% accuracy to classify 38 plant diseases from 87,000+ images. Deployed via Streamlit web app for real-time disease prediction.',
      tech: ['Python', 'TensorFlow', 'CNN', 'Streamlit', 'Cloud'],
      color: 'from-yellow-500/20 to-amber-500/20',
      border: 'border-yellow-500/30',
    },
  ];

  return (
    <section id="projects" className="py-20 bg-slate-900">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Featured <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Projects</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
              whileHover={{ y: -8 }}
              className={project.highlight ? 'md:col-span-2 lg:col-span-3' : ''}
            >
              <Card className={`bg-gradient-to-br ${project.color} backdrop-blur-sm border-2 ${project.border} h-full p-6 hover:shadow-xl transition-all duration-300 group relative overflow-hidden`}>
                {project.isOriginal && (
                  <div className="absolute top-4 right-4 flex items-center gap-2 bg-gradient-to-r from-emerald-500 to-teal-500 text-white px-3 py-1 rounded-full text-xs font-semibold shadow-lg">
                    <Sparkles className="w-3 h-3" />
                    Original Idea
                  </div>
                )}
                <div className={`flex flex-col h-full ${project.highlight ? 'md:flex-row gap-6' : ''}`}>
                  {project.highlight && (
                    <div className="md:w-1/3 flex items-center justify-center">
                      <div className="w-32 h-32 bg-gradient-to-br from-emerald-400 to-teal-500 rounded-full flex items-center justify-center shadow-2xl">
                        <Lightbulb className="w-16 h-16 text-white" />
                      </div>
                    </div>
                  )}
                  <div className={project.highlight ? 'md:w-2/3' : ''}>
                    <h3 className={`font-bold text-white mb-3 group-hover:text-cyan-400 transition-colors ${project.highlight ? 'text-2xl' : 'text-xl'}`}>
                      {project.title}
                    </h3>
                    <p className={`text-slate-300 leading-relaxed mb-4 flex-grow ${project.highlight ? 'text-base' : 'text-sm'}`}>
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-auto">
                      {project.tech.map((tech) => (
                        <Badge
                          key={tech}
                          variant="secondary"
                          className="bg-slate-800/50 text-slate-300 border border-slate-600 hover:bg-slate-700 text-xs"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;