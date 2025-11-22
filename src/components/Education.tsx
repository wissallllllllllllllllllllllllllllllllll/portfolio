import { GraduationCap, Award, BookOpen } from 'lucide-react';

export default function Education() {
  const education = [
    {
      degree: 'ICT Engineering Degree',
      school: 'Higher School of Communication of Tunis (Sup\'Com)',
      location: 'Tunis, Tunisia',
      period: 'Sep 2023 – Present',
      specialization: 'Specializing in Cybersecurity and Artificial Intelligence',
    },
    {
      degree: 'Preparatory Classes for Engineering Schools',
      school: 'Tunis Preparatory Engineering Institute (IPEIT)',
      location: 'Tunis, Tunisia',
      period: 'Sep 2021 – Jun 2023',
    },
    {
      degree: 'Baccalaureate in Mathematics, with Honors',
      school: 'Wafa High School',
      location: 'Tunis, Tunisia',
      period: 'Sep 2020 – Jun 2021',
    },
  ];

  const certifications = [
    {
      name: 'Data Analysis with Python',
      issuer: 'freeCodeCamp',
      year: '2025',
    },
    {
      name: 'TOEIC (Test of English for International Communication)',
      issuer: 'ETS',
      year: '2025',
    },
    {
      name: 'Cisco Certified Network Associate (CCNA) 1 & 2',
      issuer: 'Cisco',
      year: '2024',
    },
  ];

  return (
    <section id="education" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">
          Education & Certifications
        </h2>

        <div className="grid lg:grid-cols-2 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-cyan-500/10 rounded-lg">
                <GraduationCap className="w-6 h-6 text-cyan-400" />
              </div>
              <h3 className="text-2xl font-semibold text-white">Education</h3>
            </div>

            <div className="space-y-6">
              {education.map((edu, index) => (
                <div
                  key={index}
                  className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-6 border border-slate-700 hover:border-cyan-500/50 transition-all duration-300"
                >
                  <h4 className="text-lg font-semibold text-white mb-2">
                    {edu.degree}
                  </h4>
                  <p className="text-cyan-400 font-medium mb-1">{edu.school}</p>
                  <p className="text-slate-400 text-sm mb-2">{edu.location}</p>
                  <p className="text-slate-400 text-sm mb-2">{edu.period}</p>
                  {edu.specialization && (
                    <p className="text-slate-300 text-sm italic mt-2">
                      {edu.specialization}
                    </p>
                  )}
                  
                </div>
              ))}
            </div>
          </div>

          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2 bg-emerald-500/10 rounded-lg">
                <Award className="w-6 h-6 text-emerald-400" />
              </div>
              <h3 className="text-2xl font-semibold text-white">Certifications</h3>
            </div>

            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-6 border border-slate-700 hover:border-emerald-500/50 transition-all duration-300"
                >
                  <h4 className="text-lg font-semibold text-white mb-2">
                    {cert.name}
                  </h4>
                  <div className="flex items-center justify-between">
                    <p className="text-emerald-400 font-medium">{cert.issuer}</p>
                    <span className="text-slate-400 text-sm">{cert.year}</span>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 bg-slate-800/50 backdrop-blur-sm rounded-lg p-6 border border-slate-700">
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-violet-500/10 rounded-lg">
                  <BookOpen className="w-5 h-5 text-violet-400" />
                </div>
                <h4 className="text-lg font-semibold text-white">Leadership</h4>
              </div>
              <div>
                <p className="text-white font-medium mb-1">Community Manager</p>
                <p className="text-violet-400 text-sm mb-1">
                  IEEE GRSS Chapter of Sup'Com Student Branch
                </p>
                <p className="text-slate-400 text-sm">Jun 2024 – May 2025</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
