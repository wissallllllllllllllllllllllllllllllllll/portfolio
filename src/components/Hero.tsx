
import { Github, Linkedin, Mail, Shield, Brain } from 'lucide-react';
import wissalImg from './image/wissal.jpg';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-16">
      <div className="max-w-4xl mx-auto">
        <div className="flex flex-col md:flex-row items-center gap-8 mb-8">
          <img 
            src={wissalImg} 
            alt="Wissal Boulabiar" 
            className="w-40 h-40 md:w-48 md:h-48 rounded-full border-4 border-cyan-500/30 shadow-lg shadow-cyan-500/20 object-cover flex-shrink-0"
          />
          
          <div className="text-center md:text-left">
            <div className="mb-4 flex gap-4 justify-center md:justify-start">
              <div className="p-3 bg-cyan-500/10 rounded-lg backdrop-blur-sm border border-cyan-500/20">
                <Shield className="w-8 h-8 text-cyan-400" />
              </div>
              <div className="p-3 bg-emerald-500/10 rounded-lg backdrop-blur-sm border border-emerald-500/20">
                <Brain className="w-8 h-8 text-emerald-400" />
              </div>
            </div>

            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4">
              Wissal Boulabiar
            </h1>

            <p className="text-xl md:text-2xl text-cyan-400 mb-4">
              Cybersecurity Engineer & AI Specialist
            </p>

            <p className="text-base md:text-lg text-slate-300 leading-relaxed">
              ICT Engineering student specializing in security architecture, threat detection,
              and AI-driven solutions with hands-on experience in SIEM implementation and
              automated security response platforms.
            </p>
          </div>
        </div>

        <div className="flex justify-center md:justify-start gap-6 mb-12">
          <a
            href="https://github.com/wissallllllllllllllllllllllllllllllllll"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-slate-800 hover:bg-slate-700 rounded-lg transition-all duration-300 hover:scale-110"
          >
            <Github className="w-6 h-6 text-white" />
          </a>
          <a
            href="https://www.linkedin.com/in/wissal-boulabiar-8361bb28b/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-slate-800 hover:bg-slate-700 rounded-lg transition-all duration-300 hover:scale-110"
          >
            <Linkedin className="w-6 h-6 text-white" />
          </a>
          <a
            href="mailto:wissal.boulabiar@supcom.tn"
            className="p-3 bg-slate-800 hover:bg-slate-700 rounded-lg transition-all duration-300 hover:scale-110"
          >
            <Mail className="w-6 h-6 text-white" />
          </a>
        </div>

        <div className="flex justify-center md:justify-start">
          <a
            href="#contact"
            className="inline-block px-8 py-4 bg-gradient-to-r from-cyan-500 to-emerald-500 text-white font-semibold rounded-lg hover:shadow-lg hover:shadow-cyan-500/50 transition-all duration-300 hover:scale-105"
          >
            Get In Touch
          </a>
        </div>
      </div>
    </section>
  );
}
