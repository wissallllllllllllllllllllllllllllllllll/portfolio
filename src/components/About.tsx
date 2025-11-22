import { MapPin, Award, Languages } from 'lucide-react';

export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-12 text-center">
          About Me
        </h2>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-8 border border-slate-700 hover:border-cyan-500/50 transition-all duration-300">
            <h3 className="text-2xl font-semibold text-white mb-4">
              Professional Summary
            </h3>
            <p className="text-slate-300 leading-relaxed">
              ICT Engineering student specializing in Cybersecurity and Artificial Intelligence
              with a strong foundation in mathematics, networking, and signal processing. Proven
              track record in security architecture, threat detection, and AI-driven solutions
              with hands-on experience in SIEM implementation, intrusion detection systems, and
              automated security response platforms.
            </p>
          </div>

          <div className="space-y-6">
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-6 border border-slate-700 hover:border-cyan-500/50 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-cyan-500/10 rounded-lg">
                  <MapPin className="w-6 h-6 text-cyan-400" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-2">Location</h4>
                  <p className="text-slate-300">Tunis, Tunisia</p>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-6 border border-slate-700 hover:border-cyan-500/50 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-emerald-500/10 rounded-lg">
                  <Languages className="w-6 h-6 text-emerald-400" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-2">Languages</h4>
                  <ul className="text-slate-300 space-y-1">
                    <li>Arabic: Native</li>
                    <li>English: Advanced</li>
                    <li>French: Advanced</li>
                    <li>German: Beginner</li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-6 border border-slate-700 hover:border-cyan-500/50 transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="p-2 bg-violet-500/10 rounded-lg">
                  <Award className="w-6 h-6 text-violet-400" />
                </div>
                <div>
                  <h4 className="text-white font-semibold mb-2">Achievement</h4>
                  <p className="text-slate-300">
                    Ranked 52/1,257 in national engineering entrance exam
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
