import { Briefcase, Calendar } from 'lucide-react';

export default function Experience() {
  const experiences = [
    {
      title: 'Cyber Security Engineer Intern',
      company: '6NLG',
      location: 'Paris, France',
      period: 'Sep 2025 – Present',
      responsibilities: [
        'Conducted comprehensive security audits of next-generation proxy solutions',
        'Identified critical misconfigurations: inconsistent filtering rules, insufficient logging, outdated SSL/TLS protocols',
        'Designed algorithms for automated error detection and security compliance monitoring',
        'Architecting integration into SOAR platform with automated alerts and hardening recommendations',
      ],
    },
    {
      title: 'Data Science & AI Intern',
      company: 'HeliTour Tunisia',
      location: 'Tunis, Tunisia',
      period: 'Jul 2025 – Aug 2025',
      responsibilities: [
        'Developed ML models for fraud detection in reservations, reducing detection time by 60%',
        'Built real-time Streamlit dashboard for anomaly visualization and decision-making',
        'Performed customer segmentation on 50,000+ records using PCA and K-means',
      ],
    },
    {
      title: 'AI & Web Development Intern',
      company: 'Mediaton Lab, Sup\'Com',
      location: 'Ariana, Tunisia',
      period: 'Jul 2025 – Aug 2025',
      responsibilities: [
        'Built AI-powered educational platform with adaptive chatbot and quiz-based course generator',
        'Tech stack: Python, FastAPI, scikit-learn, Hugging Face, PostgreSQL, Streamlit',
        'Created teacher dashboard for monitoring student progress and performance analytics',
      ],
    },
    {
      title: 'Software Engineer Intern',
      company: 'Progress Engineering',
      location: 'Ariana, Tunisia',
      period: 'Jul 2024 – Aug 2024',
      responsibilities: [
        'Developed real-time face detection system for student ID cards with 95% accuracy',
        'Integrated computer vision platform into Flask web application with RESTful API',
      ],
    },
  ];

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">
          Professional Experience
        </h2>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-6 md:p-8 border border-slate-700 hover:border-cyan-500/50 transition-all duration-300 hover:shadow-xl hover:shadow-cyan-500/10"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div className="flex items-start gap-4 mb-4 md:mb-0">
                  <div className="p-2 bg-cyan-500/10 rounded-lg mt-1">
                    <Briefcase className="w-5 h-5 text-cyan-400" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-1">
                      {exp.title}
                    </h3>
                    <p className="text-cyan-400 font-medium">{exp.company}</p>
                    <p className="text-slate-400 text-sm">{exp.location}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-slate-400 text-sm md:ml-4">
                  <Calendar className="w-4 h-4" />
                  <span>{exp.period}</span>
                </div>
              </div>

              <ul className="space-y-2 ml-12">
                {exp.responsibilities.map((resp, idx) => (
                  <li key={idx} className="text-slate-300 flex items-start">
                    <span className="text-cyan-400 mr-2">•</span>
                    <span>{resp}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
