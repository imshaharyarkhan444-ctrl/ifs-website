import { motion } from 'framer-motion';
import {
  Brain,
  Glasses,
  Eye,
  Cloud,
  Smartphone,
  Mic,
  ShieldCheck,
  Wifi,
  Plane,
  GraduationCap,
  Stethoscope,
  Briefcase,
  Landmark,
  Users,
  Rocket,
  HandHeart,
  HeartPulse,
  Mic2,
  Globe2,
  Sparkles,
} from 'lucide-react';

const SectionHeader = ({ eyebrow, title, description }: { eyebrow: string; title: React.ReactNode; description?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: '-80px' }}
    transition={{ duration: 0.6 }}
    className="text-center max-w-3xl mx-auto mb-14 lg:mb-20"
  >
    <div className="inline-block px-3 py-1 bg-blue-50 border border-blue-100 rounded-full text-xs font-semibold text-blue-700 mb-4 tracking-wide">
      {eyebrow}
    </div>
    <h2 className="text-3xl lg:text-5xl font-bold mb-5 leading-tight" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
      {title}
    </h2>
    {description && <p className="text-lg text-slate-600 leading-relaxed">{description}</p>}
  </motion.div>
);

/* ============================ TECH STACK ============================ */
const techStack = [
  { icon: Brain, title: 'Artificial Intelligence', text: 'Speech recognition and neural-machine translation models.', color: 'from-blue-500 to-indigo-600' },
  { icon: Glasses, title: 'Augmented Reality', text: 'Subtitle display projected inside the contact lens.', color: 'from-cyan-500 to-blue-500' },
  { icon: Eye, title: 'Smart Contact Lens', text: 'Micro-display wearable embedded in a contact lens.', color: 'from-blue-500 to-cyan-500' },
  { icon: Cloud, title: 'Cloud Computing', text: 'Processing power and global language databases.', color: 'from-sky-500 to-blue-600' },
  { icon: Smartphone, title: 'Smartphone App', text: 'User settings, preferences, and control system.', color: 'from-indigo-500 to-blue-500' },
  { icon: Mic, title: 'Microphone Device', text: 'High-fidelity voice capture for clean input.', color: 'from-blue-600 to-cyan-600' },
  { icon: ShieldCheck, title: 'Cybersecurity', text: 'End-to-end encryption and privacy-by-design.', color: 'from-cyan-600 to-teal-500' },
  { icon: Wifi, title: 'Wireless Connectivity', text: 'Seamless low-latency communication between devices.', color: 'from-teal-500 to-cyan-500' },
];

export function TechStack() {
  return (
    <section id="technology" className="relative py-20 lg:py-32 bg-white overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-30" />
      <div className="absolute top-20 right-1/3 w-[500px] h-[500px] bg-blue-200/20 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="TECHNOLOGY STACK"
          title={<>Powered by <span className="gradient-text">cutting-edge tech</span></>}
          description="A carefully integrated stack of AI, AR, cloud, and wearable technologies working together to deliver seamless real-time translation."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {techStack.map((t, i) => (
            <motion.div
              key={t.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="group bg-white rounded-2xl p-6 border border-slate-100 card-shadow card-shadow-hover transition-all duration-300 relative overflow-hidden"
            >
              <div className={`absolute -top-8 -right-8 w-24 h-24 bg-gradient-to-br ${t.color} opacity-0 group-hover:opacity-20 rounded-full blur-2xl transition-opacity`} />
              <div className={`relative w-12 h-12 rounded-xl bg-gradient-to-br ${t.color} flex items-center justify-center mb-4 shadow-lg`}>
                <t.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-base font-bold text-slate-900 mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                {t.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">{t.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================ APPLICATIONS ============================ */
const applications = [
  { icon: Plane, title: 'Travel & Tourism', text: 'Communicate easily in foreign countries without language guides or translation apps.' },
  { icon: GraduationCap, title: 'Education', text: 'Understand lectures and classroom discussions from international educators.' },
  { icon: Stethoscope, title: 'Healthcare', text: 'Improve doctor-patient communication and reduce medical misunderstandings.' },
  { icon: Briefcase, title: 'Business', text: 'Support international meetings, negotiations, and global collaboration.' },
  { icon: Landmark, title: 'Government & Diplomacy', text: 'Enable effective communication in international relations and diplomacy.' },
  { icon: Users, title: 'Daily Communication', text: 'Connect naturally with people from different cultures every day.' },
];

export function Applications() {
  return (
    <section id="applications" className="relative py-20 lg:py-32 bg-slate-50 overflow-hidden">
      <div className="absolute inset-0 dot-bg opacity-40" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="APPLICATIONS"
          title={<>Where it can <span className="gradient-text">make a difference</span></>}
          description="From global travel to life-saving medical care, the Translator Lens unlocks new possibilities across industries."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {applications.map((app, i) => (
            <motion.div
              key={app.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="group relative bg-white rounded-2xl p-7 border border-slate-100 card-shadow card-shadow-hover transition-all duration-300 overflow-hidden"
            >
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-cyan-500 scale-x-0 group-hover:scale-x-100 transition-transform origin-left" />
              <div className="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center mb-4 group-hover:bg-gradient-to-br group-hover:from-blue-500 group-hover:to-cyan-500 transition-all">
                <app.icon className="w-6 h-6 text-blue-600 group-hover:text-white transition-colors" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                {app.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">{app.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================ FUTURE SCOPE ============================ */
const futureFeatures = [
  { icon: Wifi, title: 'Offline Translation', text: 'On-device AI models for translation without internet access.' },
  { icon: HandHeart, title: 'Sign Language Recognition', text: 'Visual gesture recognition to bridge hearing and spoken language gaps.' },
  { icon: HeartPulse, title: 'Emotion Detection', text: 'Read emotional tone in voice to capture meaning beyond words.' },
  { icon: Mic2, title: 'Voice Cloning', text: 'Produce translated speech in the user’s own voice for natural feel.' },
  { icon: Globe2, title: 'Better Accent Recognition', text: 'Train on regional accents for improved accuracy worldwide.' },
  { icon: Stethoscope, title: 'Medical Communication Mode', text: 'Specialized medical vocabulary for precise clinical conversations.' },
  { icon: Rocket, title: 'Global Commercial Expansion', text: 'Scale production and distribution to reach users worldwide.' },
  { icon: Sparkles, title: 'Advanced AR Interface', text: 'Context-aware AR overlays with visual translation hints.' },
];

const timeline = [
  { year: '2026', title: 'Concept Design', desc: 'Initial research and system architecture' },
  { year: '2027', title: 'Prototype Development', desc: 'Hardware + software prototype build' },
  { year: '2028', title: 'AI Testing', desc: 'Model accuracy and latency optimization' },
  { year: '2029', title: 'Pilot Programs', desc: 'Real-world trials with early adopters' },
  { year: '2030', title: 'Commercial Launch', desc: 'First-generation product release' },
  { year: '2032', title: 'Global Expansion', desc: 'Worldwide availability and ecosystem' },
];

export function FutureScope() {
  return (
    <section id="future" className="relative py-20 lg:py-32 bg-gradient-to-b from-white via-blue-50/40 to-white overflow-hidden">
      <div className="absolute top-40 right-0 w-[500px] h-[500px] bg-cyan-200/20 rounded-full blur-3xl" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="FUTURE SCOPE"
          title={<>The <span className="gradient-text">road ahead</span></>}
          description="Future versions of the AI-Powered Universal Translator Lens may include advanced features that make communication even more natural and inclusive."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-20">
          {futureFeatures.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.06 }}
              className="bg-white rounded-2xl p-5 border border-slate-100 card-shadow card-shadow-hover transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-50 to-cyan-50 flex items-center justify-center mb-3 border border-blue-100">
                <f.icon className="w-5 h-5 text-blue-600" />
              </div>
              <h3 className="text-sm font-bold text-slate-900 mb-1.5" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                {f.title}
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">{f.text}</p>
            </motion.div>
          ))}
        </div>

        {/* Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
        >
          <h3 className="text-center text-xl lg:text-2xl font-bold text-slate-900 mb-10" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
            Development Roadmap
          </h3>
          <div className="relative">
            {/* Line */}
            <div className="absolute left-4 lg:left-1/2 lg:-translate-x-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 via-cyan-400 to-blue-600" />

            <div className="space-y-6 lg:space-y-10">
              {timeline.map((t, i) => (
                <motion.div
                  key={t.year}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-60px' }}
                  transition={{ duration: 0.5, delay: i * 0.07 }}
                  className={`relative flex items-start gap-6 lg:gap-0 ${i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'}`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 lg:left-1/2 lg:-translate-x-1/2 w-4 h-4 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 ring-4 ring-white shadow-md z-10" />

                  {/* Content */}
                  <div className={`ml-12 lg:ml-0 lg:w-1/2 ${i % 2 === 0 ? 'lg:pr-12 lg:text-right' : 'lg:pl-12'}`}>
                    <div className="inline-block bg-white rounded-2xl p-5 border border-slate-100 card-shadow">
                      <div className="text-xs font-bold text-blue-600 mb-1">{t.year}</div>
                      <div className="text-base font-bold text-slate-900 mb-1" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                        {t.title}
                      </div>
                      <div className="text-sm text-slate-600">{t.desc}</div>
                    </div>
                  </div>
                  <div className="hidden lg:block lg:w-1/2" />
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
