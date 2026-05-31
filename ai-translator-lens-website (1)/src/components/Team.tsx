import { useState } from 'react';
import { motion } from 'framer-motion';
import { Send, Mail, ExternalLink, GraduationCap, Sparkles, User } from 'lucide-react';

const team = [
  { name: 'Shaharyar Khan', roll: 'IU09-0122-9046', role: 'Project Lead & Research' },
  { name: 'Zouyah Fatimma', roll: 'IU02-0323-0445', role: 'AI & Research' },
  { name: 'Eisha Sohail', roll: 'IU02-0125-0533', role: 'Design & Documentation' },
  { name: 'Tasmiya', roll: 'IU02-0123-0557', role: 'Research & Analysis' },
  { name: 'Farjah Arshad', roll: 'IU02-0323-0350', role: 'Technical Research' },
  { name: 'Syeda Kubra Fatima', roll: 'IU02-0323-0204', role: 'Presentation & Research' },
];

const initials = (name: string) =>
  name.split(' ').map((n) => n[0]).join('').slice(0, 2).toUpperCase();

export function Team() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3500);
    setForm({ name: '', email: '', message: '' });
  };

  return (
    <section id="team" className="relative py-20 lg:py-32 bg-slate-50 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute top-1/3 -left-40 w-96 h-96 bg-blue-300/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/3 -right-40 w-96 h-96 bg-cyan-300/20 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-3xl mx-auto mb-14 lg:mb-16"
        >
          <div className="inline-block px-3 py-1 bg-blue-50 border border-blue-100 rounded-full text-xs font-semibold text-blue-700 mb-4 tracking-wide">
            PROJECT TEAM
          </div>
          <h2 className="text-3xl lg:text-5xl font-bold mb-5 leading-tight" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Meet the <span className="gradient-text">team</span> behind the project
          </h2>
          <p className="text-lg text-slate-600 leading-relaxed">
            A dedicated group of students from Iqra University working together to reimagine the future of global communication.
          </p>
        </motion.div>

        {/* Course / University Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.5 }}
          className="grid sm:grid-cols-3 gap-4 mb-12"
        >
          {[
            { label: 'Course', value: 'Introduction to Future Studies' },
            { label: 'Submitted To', value: 'Ms. Sumra Peeran' },
            { label: 'University', value: 'Iqra University', link: 'https://www.iqra.edu.pk' },
          ].map((info) => (
            <div
              key={info.label}
              className="bg-white rounded-2xl p-5 border border-slate-100 card-shadow text-center"
            >
              <div className="text-xs font-semibold text-blue-600 mb-1 tracking-wide">{info.label.toUpperCase()}</div>
              {info.link ? (
                <a href={info.link} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 text-sm font-bold text-slate-900 hover:text-blue-600 transition-colors">
                  {info.value}
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : (
                <div className="text-sm font-bold text-slate-900">{info.value}</div>
              )}
            </div>
          ))}
        </motion.div>

        {/* Team Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-20">
          {team.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="group bg-white rounded-2xl p-6 border border-slate-100 card-shadow card-shadow-hover transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-100/40 rounded-full blur-2xl group-hover:bg-blue-200/50 transition-colors" />
              <div className="relative flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center text-white font-bold shadow-lg shadow-blue-500/20 flex-shrink-0" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  {initials(m.name)}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="font-bold text-slate-900 truncate" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    {m.name}
                  </div>
                  <div className="text-xs font-mono text-blue-600 mt-0.5">{m.roll}</div>
                  <div className="text-xs text-slate-500 mt-1">{m.role}</div>
                </div>
                <a
                  href="#"
                  className="opacity-0 group-hover:opacity-100 transition-opacity w-8 h-8 rounded-lg bg-slate-50 flex items-center justify-center text-slate-500 hover:text-blue-600 hover:bg-blue-50"
                  aria-label={`${m.name} profile`}
                >
                  <User className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Contact Form */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="max-w-3xl mx-auto"
        >
          <div className="bg-white rounded-3xl p-8 lg:p-12 border border-slate-100 card-shadow relative overflow-hidden">
            <div className="absolute -top-20 -right-20 w-64 h-64 bg-blue-100/40 rounded-full blur-3xl" />
            <div className="absolute -bottom-20 -left-20 w-64 h-64 bg-cyan-100/40 rounded-full blur-3xl" />

            <div className="relative">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-blue-500/20">
                  <Mail className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-xl lg:text-2xl font-bold text-slate-900" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    Get in touch
                  </h3>
                  <p className="text-sm text-slate-500">Have a question about the project? Send us a message.</p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="mt-8 space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-2 uppercase tracking-wide">Full Name</label>
                    <input
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm({ ...form, name: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="Your name"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-700 mb-2 uppercase tracking-wide">Email Address</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                      placeholder="you@example.com"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-2 uppercase tracking-wide">Message</label>
                  <textarea
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-slate-900 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all resize-none"
                    placeholder="Write your message here..."
                  />
                </div>
                <button
                  type="submit"
                  disabled={submitted}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold rounded-xl hover:shadow-xl hover:shadow-blue-500/30 hover:-translate-y-0.5 transition-all disabled:opacity-60"
                >
                  {submitted ? (
                    <>
                      <Sparkles className="w-4 h-4" />
                      Message Sent — Thank you!
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ============================ FOOTER ============================ */
export function Footer() {
  return (
    <footer className="relative bg-slate-900 text-slate-300 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-blue-900/40 via-slate-900 to-slate-900" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-cyan-600/10 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid md:grid-cols-3 gap-10 mb-10">
          <div>
            <a href="#home" className="flex items-center gap-2.5 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center shadow-lg shadow-blue-500/30">
                <Sparkles className="w-5 h-5 text-white" strokeWidth={2.5} />
              </div>
              <div>
                <div className="font-bold text-white" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  AI Translator Lens
                </div>
                <div className="text-xs text-slate-400">Future Communication</div>
              </div>
            </a>
            <p className="text-sm text-slate-400 leading-relaxed max-w-xs">
              Breaking language barriers through Artificial Intelligence, Augmented Reality, and smart wearable technology.
            </p>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Project Info</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li className="flex items-center gap-2"><GraduationCap className="w-4 h-4 text-blue-400" /> Introduction to Future Studies</li>
              <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-blue-400" /> Iqra University</li>
              <li className="flex items-center gap-2"><span className="w-1 h-1 rounded-full bg-blue-400" /> Submitted to Ms. Sumra Peeran</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-bold mb-4" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>Quick Links</h4>
            <ul className="space-y-2 text-sm">
              {[
                { label: 'About', href: '#about' },
                { label: 'Objectives', href: '#objectives' },
                { label: 'Technology', href: '#technology' },
                { label: 'Team', href: '#team' },
              ].map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="text-slate-400 hover:text-white transition-colors">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500 text-center sm:text-left">
            © 2026 AI-Powered Universal Translator Lens · Iqra University · All rights reserved.
          </p>
          <p className="text-xs text-slate-500">
            Future Communication Technology
          </p>
        </div>
      </div>
    </footer>
  );
}
