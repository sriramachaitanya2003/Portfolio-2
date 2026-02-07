import React from 'react';
import { motion } from 'framer-motion';
import { GraduationCap, Award } from 'lucide-react';
import { Card } from './ui/card';

const Education = () => {
  const education = [
    {
      degree: 'B.Tech in Information Technology',
      institution: 'VIT Vellore',
      duration: '2021 - 2025',
      grade: 'CGPA: 8.09/10',
      icon: GraduationCap,
    },
    {
      degree: 'Higher Secondary Education',
      institution: 'Sri Chaitanya Junior College',
      duration: '2019 - 2021',
      grade: 'Percentage: 94.7%',
      icon: Award,
    },
    {
      degree: 'Secondary Education (10th)',
      institution: 'Sri Vijnana Vihara English Medium High School',
      duration: '2019',
      grade: 'CGPA: 9.8/10',
      icon: Award,
    },
  ];

  return (
    <section id="education" className="py-20 bg-slate-950">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Education & <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Certifications</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto"></div>
        </motion.div>

        <div className="max-w-4xl mx-auto space-y-6">
          {education.map((edu, index) => (
            <motion.div
              key={edu.degree}
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="bg-slate-800/30 border-slate-700 p-6 hover:bg-slate-800/50 transition-all duration-300">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-12 h-12 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
                      <edu.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <div className="flex-grow">
                    <h3 className="text-xl font-bold text-white mb-1">{edu.degree}</h3>
                    <p className="text-cyan-400 font-semibold mb-2">{edu.institution}</p>
                    <div className="flex flex-wrap gap-4 text-sm text-slate-400">
                      <span>{edu.duration}</span>
                      <span className="text-slate-300 font-semibold">{edu.grade}</span>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}

          {/* AWS Certification */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.5 }}
            className="mt-8"
          >
            <Card className="bg-gradient-to-br from-orange-500/20 to-yellow-500/20 border-2 border-orange-500/30 p-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-400 to-yellow-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <div className="flex-grow">
                  <h3 className="text-xl font-bold text-white mb-1">AWS Certified Cloud Practitioner</h3>
                  <p className="text-slate-300 mb-2">Amazon Web Services</p>
                  <a
                    href="https://cp.certmetrics.com/amazon/en/public/verify/credential/17f518b985ea4f99ae61465a561877d5"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-cyan-400 hover:text-cyan-300 text-sm font-semibold underline"
                  >
                    Verify Credential →
                  </a>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Forage Experience */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.5, duration: 0.5 }}
          >
            <Card className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border-2 border-purple-500/30 p-6">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-400 to-pink-500 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Award className="w-8 h-8 text-white" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white mb-1">Working as a Software Engineer at a Start Up</h3>
                  <p className="text-slate-300 mb-1">Y Combinator - Forage</p>
                  <p className="text-slate-400 text-sm">Completed virtual software engineering simulation</p>
                </div>
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Education;