import { Mail, Linkedin, Github, Phone, MapPin } from 'lucide-react';

export default function Contact() {
  const contactInfo = [
    {
      icon: Mail,
      label: 'Email',
      value: 'wissal.boulabiar@supcom.tn',
      href: 'mailto:wissal.boulabiar@supcom.tn',
      color: 'cyan',
    },
    {
      icon: Phone,
      label: 'Phone',
      value: '+216 52 011 250',
      href: 'tel:+21652011250',
      color: 'emerald',
    },
    {
      icon: MapPin,
      label: 'Location',
      value: 'Tunis, Tunisia',
      color: 'violet',
    },
  ];

  const socialLinks = [
    {
      icon: Github,
      label: 'GitHub',
      href: 'https://github.com/wissallllllllllllllllllllllllllllllllll',
      color: 'slate',
    },
    {
      icon: Linkedin,
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/wissal-boulabiar-8361bb28b/',
      color: 'blue',
    },
  ];

  const interests = [
    'Cybersecurity Research',
    'AI Ethics',
    'Threat Intelligence',
    'Digital Forensics',
    'Fitness',
    'Painting',
    'Astronomy',
  ];

  return (
    <section id="contact" className="py-20 px-4 sm:px-6 lg:px-8 bg-slate-800/30">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl md:text-5xl font-bold text-white mb-4 text-center">
          Get In Touch
        </h2>
        <p className="text-slate-400 text-center mb-12 max-w-2xl mx-auto">
          Interested in collaboration or have a project in mind? Feel free to reach out!
        </p>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          <div>
            <h3 className="text-2xl font-semibold text-white mb-6">
              Contact Information
            </h3>
            <div className="space-y-4">
              {contactInfo.map((contact, index) => {
                const Icon = contact.icon;
                const content = (
                  <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-6 border border-slate-700 hover:border-cyan-500/50 transition-all duration-300">
                    <div className="flex items-center gap-4">
                      <div className={`p-3 ${contact.color === 'cyan' ? 'bg-cyan-500/10' : contact.color === 'emerald' ? 'bg-emerald-500/10' : 'bg-violet-500/10'} rounded-lg`}>
                        <Icon className={`w-5 h-5 ${contact.color === 'cyan' ? 'text-cyan-400' : contact.color === 'emerald' ? 'text-emerald-400' : 'text-violet-400'}`} />
                      </div>
                      <div>
                        <p className="text-slate-400 text-sm">{contact.label}</p>
                        <p className="text-white font-medium">{contact.value}</p>
                      </div>
                    </div>
                  </div>
                );

                return contact.href ? (
                  <a key={index} href={contact.href} className="block">
                    {content}
                  </a>
                ) : (
                  <div key={index}>{content}</div>
                );
              })}
            </div>

            <div className="mt-6">
              <h4 className="text-lg font-semibold text-white mb-4">Social Links</h4>
              <div className="flex gap-4">
                {socialLinks.map((social, index) => {
                  const Icon = social.icon;
                  return (
                    <a
                      key={index}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-4 bg-slate-800/50 hover:bg-slate-700/50 rounded-lg border border-slate-700 hover:border-cyan-500/50 transition-all duration-300 hover:scale-110"
                    >
                      <Icon className="w-6 h-6 text-white" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-semibold text-white mb-6">
              Interests & Hobbies
            </h3>
            <div className="bg-slate-800/50 backdrop-blur-sm rounded-lg p-6 border border-slate-700">
              <div className="flex flex-wrap gap-3">
                {interests.map((interest, index) => (
                  <span
                    key={index}
                    className="bg-slate-700/50 text-slate-300 px-4 py-2 rounded-full text-sm hover:bg-slate-700 transition-colors duration-200"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 bg-gradient-to-br from-cyan-500/10 to-emerald-500/10 backdrop-blur-sm rounded-lg p-6 border border-cyan-500/20">
              <h4 className="text-lg font-semibold text-white mb-3">
                Open to Opportunities
              </h4>
              <p className="text-slate-300 text-sm leading-relaxed">
                Currently seeking opportunities in cybersecurity engineering, AI/ML security,
                and threat detection. Available for internships, full-time positions, and
                collaborative projects in these domains.
              </p>
            </div>
          </div>
        </div>

        <div className="text-center pt-8 border-t border-slate-700">
          <p className="text-slate-400 flex items-center justify-center gap-2">
            Built by Wissal Boulabiar
          </p>
          <p className="text-slate-500 text-sm mt-2">
            Cybersecurity Engineer & AI Specialist
          </p>
        </div>
      </div>
    </section>
  );
}
