import React from 'react';
import { motion } from 'framer-motion';
import { Code2, Award, Briefcase } from 'lucide-react';
import { Card } from './ui/card';

const About = () => {
  const stats = [
    { icon: Code2, label: 'Projects Completed', value: '5+' },
    { icon: Award, label: 'CGPA', value: '8.09' },
    { icon: Briefcase, label: 'Certifications', value: 'AWS Certified' },
  ];

  return (
    <section id="about" className="py-20 bg-slate-900">
      <div className="container mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-500">Me</span>
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-cyan-400 to-blue-500 mx-auto"></div>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 mb-12">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1, duration: 0.5 }}
            >
              <Card className="bg-slate-800/50 border-slate-700 p-6 text-center hover:bg-slate-800 transition-all duration-300 hover:shadow-lg hover:shadow-cyan-500/10">
                <stat.icon className="w-10 h-10 text-cyan-400 mx-auto mb-3" />
                <h3 className="text-3xl font-bold text-white mb-2">{stat.value}</h3>
                <p className="text-slate-400 text-sm">{stat.label}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <Card className="bg-slate-800/30 border-slate-700 p-8">
            <div className="space-y-6 text-slate-300 leading-relaxed">
              <p className="text-lg">
                I'm a recent graduate from <span className="text-cyan-400 font-semibold">VIT Vellore</span> with a B.Tech in Information Technology (CGPA: 8.09/10). I have a strong passion for web development and building scalable applications that solve real-world problems.
              </p>
              <p className="text-lg">
                My journey in tech has been driven by curiosity and a desire to create impactful solutions. From developing dynamic entrance examination platforms to building ML-powered phishing detection systems, I enjoy tackling challenging problems with innovative approaches.
              </p>
              <p className="text-lg">
                I'm currently seeking opportunities in <span className="text-cyan-400 font-semibold">Software Engineering, Full Stack Development, and Web Development</span> roles where I can contribute my skills and continue growing as a developer.
              </p>
            </div>
          </Card>
        </motion.div>
      </div>
    </section>
  );
};

export default About;