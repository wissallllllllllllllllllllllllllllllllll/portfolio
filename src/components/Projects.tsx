import { Shield, Activity, AlertTriangle } from 'lucide-react';

export default function Projects() {
  const projects = [
    {
      title: 'Cybersecurity Monitoring & Incident Response',
      type: 'Personal Project',
      icon: Shield,
      description: 'Comprehensive security monitoring and incident response system for enterprise environments',
      highlights: [
        'Built virtual corporate network in VirtualBox with Windows/Linux systems',
        'Deployed Wazuh SIEM with ELK Stack for log monitoring and threat intelligence',
        'Conducted vulnerability assessments with OpenVAS and Nmap',
        'Remediated 15+ high-risk vulnerabilities',
        'Simulated APTs: brute-force, SQL injection, privilege escalation',
      ],
      technologies: ['Wazuh', 'ELK Stack', 'OpenVAS', 'Nmap', 'VirtualBox'],
      color: 'cyan',
    },
    {
      title: 'Intrusion Detection System (IDS)',
      type: 'Academic Project',
      icon: AlertTriangle,
      description: 'Advanced IDS with ML-powered anomaly detection and real-time threat visualization',
      highlights: [
        'Deployed IDS using Wazuh with CALDERA for adversary emulation',
        'Reduced attack response time by 40%',
        'Enhanced anomaly detection by 30% using UEBA and Isolation Forest algorithms',
        'Built Streamlit dashboard for real-time security event visualization',
      ],
      technologies: ['Wazuh', 'CALDERA', 'Python', 'Streamlit', 'Machine Learning'],
      color: 'emerald',
    },
    {
      title: 'AI-Powered Educational Platform',
      type: 'Professional Project',
      icon: Activity,
      description: 'Intelligent learning platform with adaptive features and performance analytics',
      highlights: [
        'Developed adaptive chatbot for personalized learning',
        'Implemented quiz-based course generator',
        'Created CV parsing module for student profiles',
        'Built comprehensive teacher dashboard for analytics',
      ],
      technologies: ['FastAPI', 'scikit-learn', 'Hugging Face', 'PostgreSQL', 'Streamlit'],
      color: 'violet',
    },
  ];

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-center">
          Featured Projects
        </h2>
        <p className="text-slate-400 text-center mb-12 max-w-2xl mx-auto">
          Hands-on experience in security monitoring, threat detection, and AI-driven solutions
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            const colorClasses = {
              cyan: 'bg-cyan-500/10 border-cyan-500/20 text-cyan-400 hover:border-cyan-500/50',
              emerald: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400 hover:border-emerald-500/50',
              violet: 'bg-violet-500/10 border-violet-500/20 text-violet-400 hover:border-violet-500/50',
            };

            return (
              <div
                key={index}
                className={`backdrop-blur-sm rounded-lg p-6 border transition-all duration-300 hover:shadow-xl ${
                  colorClasses[project.color as keyof typeof colorClasses]
                }`}
              >
                <div className="flex items-start justify-between mb-4">
                  <div className={`p-3 rounded-lg ${project.color === 'cyan' ? 'bg-cyan-500/10' : project.color === 'emerald' ? 'bg-emerald-500/10' : 'bg-violet-500/10'}`}>
                    <Icon className={`w-6 h-6 ${project.color === 'cyan' ? 'text-cyan-400' : project.color === 'emerald' ? 'text-emerald-400' : 'text-violet-400'}`} />
                  </div>
                  <span className="text-xs text-slate-400 bg-slate-800 px-3 py-1 rounded-full">
                    {project.type}
                  </span>
                </div>

                <h3 className="text-xl font-semibold text-white mb-2">
                  {project.title}
                </h3>
                <p className="text-slate-400 text-sm mb-4">
                  {project.description}
                </p>

                <ul className="space-y-2 mb-4">
                  {project.highlights.slice(0, 3).map((highlight, idx) => (
                    <li key={idx} className="text-slate-300 text-sm flex items-start">
                      <span className={`mr-2 ${project.color === 'cyan' ? 'text-cyan-400' : project.color === 'emerald' ? 'text-emerald-400' : 'text-violet-400'}`}>•</span>
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {project.technologies.slice(0, 3).map((tech, idx) => (
                    <span
                      key={idx}
                      className="text-xs bg-slate-800 text-slate-300 px-2 py-1 rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
