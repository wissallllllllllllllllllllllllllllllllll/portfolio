import { Code, Shield, Brain, Database, BarChart, Server } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      title: 'Programming Languages',
      icon: Code,
      skills: ['Python', 'C++', 'Bash/Shell Scripting', 'SQL'],
      color: 'cyan',
    },
    {
      title: 'Cybersecurity Tools',
      icon: Shield,
      skills: [
        'Wazuh SIEM',
        'ELK Stack',
        'Nmap',
        'Wireshark',
        'CALDERA',
        'OpenVAS',
        'UEBA',
      ],
      color: 'emerald',
    },
    {
      title: 'AI & Machine Learning',
      icon: Brain,
      skills: [
        'TensorFlow',
        'Scikit-learn',
        'LangChain',
        'Hugging Face',
        'Pandas',
        'NumPy',
      ],
      color: 'violet',
    },
    {
      title: 'Web Development',
      icon: Server,
      skills: ['FastAPI', 'Flask', 'RESTful APIs', 'PostgreSQL', 'MongoDB'],
      color: 'amber',
    },
    {
      title: 'Data Visualization',
      icon: BarChart,
      skills: ['Streamlit', 'Matplotlib', 'Seaborn', 'Power BI', 'Plotly'],
      color: 'rose',
    },
    {
      title: 'Operating Systems',
      icon: Database,
      skills: [
        'Linux (Ubuntu, Kali, Debian)',
        'Windows Server',
        'VirtualBox',
        'VMware',
      ],
      color: 'blue',
    },
  ];

  const colorClasses = {
    cyan: 'bg-cyan-500/10 border-cyan-500/20 hover:border-cyan-500/50',
    emerald: 'bg-emerald-500/10 border-emerald-500/20 hover:border-emerald-500/50',
    violet: 'bg-violet-500/10 border-violet-500/20 hover:border-violet-500/50',
    amber: 'bg-amber-500/10 border-amber-500/20 hover:border-amber-500/50',
    rose: 'bg-rose-500/10 border-rose-500/20 hover:border-rose-500/50',
    blue: 'bg-blue-500/10 border-blue-500/20 hover:border-blue-500/50',
  };

  const iconColorClasses = {
    cyan: 'bg-cyan-500/10 text-cyan-400',
    emerald: 'bg-emerald-500/10 text-emerald-400',
    violet: 'bg-violet-500/10 text-violet-400',
    amber: 'bg-amber-500/10 text-amber-400',
    rose: 'bg-rose-500/10 text-rose-400',
    blue: 'bg-blue-500/10 text-blue-400',
  };

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-center">
          Technical Skills
        </h2>
        <p className="text-slate-400 text-center mb-12 max-w-2xl mx-auto">
          Comprehensive expertise across cybersecurity, AI/ML, and software development
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            return (
              <div
                key={index}
                className={`backdrop-blur-sm rounded-lg p-6 border transition-all duration-300 hover:shadow-xl ${
                  colorClasses[category.color as keyof typeof colorClasses]
                }`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className={`p-2 rounded-lg ${iconColorClasses[category.color as keyof typeof iconColorClasses]}`}>
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="text-lg font-semibold text-white">
                    {category.title}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, idx) => (
                    <span
                      key={idx}
                      className="text-sm bg-slate-800/50 text-slate-300 px-3 py-1 rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>

        <div className="mt-12 bg-slate-800/50 backdrop-blur-sm rounded-lg p-6 border border-slate-700">
          <h3 className="text-xl font-semibold text-white mb-4">
            Security Frameworks & Methodologies
          </h3>
          <div className="flex flex-wrap gap-3">
            {['MITRE ATT&CK', 'OWASP', 'NIST Cybersecurity Framework', 'Agile/Scrum'].map(
              (framework, idx) => (
                <span
                  key={idx}
                  className="bg-slate-700/50 text-slate-300 px-4 py-2 rounded-lg text-sm"
                >
                  {framework}
                </span>
              )
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
