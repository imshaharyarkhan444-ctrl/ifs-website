import { motion } from 'framer-motion';
import {
  Zap,
  Hand,
  Eye,
  Brain,
  Globe,
  Smile,
  Plane,
  GraduationCap,
  Stethoscope,
  Briefcase,
  Cpu,
  ArrowDown,
  Mic,
  Cloud,
  MonitorSmartphone,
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

/* ============================ OBJECTIVES ============================ */
const objectives = [
  { icon: Zap, title: 'Real-Time Translation', text: 'Translate spoken conversations instantly with near-zero latency.' },
  { icon: Hand, title: 'Hands-Free Communication', text: 'No need to hold phones or use external translation devices.' },
  { icon: Eye, title: 'AR Display', text: 'Show translated subtitles directly in the user’s vision.' },
  { icon: Brain, title: 'AI Learning', text: 'Learn accents, speaking patterns, and contextual nuances.' },
  { icon: Globe, title: 'Global Communication', text: 'Support seamless communication across cultures worldwide.' },
  { icon: Smile, title: 'User Convenience', text: 'Create a simple, natural, and effortless user experience.' },
];

export function Objectives() {
  return (
    <section id="objectives" className="relative py-20 lg:py-32 bg-slate-50 overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute top-20 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-blue-200/20 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="PROJECT OBJECTIVES"
          title={<>What we aim to <span className="gradient-text">achieve</span></>}
          description="Our mission is to build a future where language is no longer a barrier. These objectives drive every design decision of the AI Translator Lens."
        />

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {objectives.map((obj, i) => (
            <motion.div
              key={obj.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="group bg-white rounded-2xl p-6 lg:p-7 border border-slate-100 card-shadow card-shadow-hover transition-all duration-300 relative overflow-hidden"
            >
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-100/40 rounded-full blur-2xl group-hover:bg-blue-200/60 transition-colors" />
              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 flex items-center justify-center mb-4 border border-blue-100">
                  <obj.icon className="w-6 h-6 text-blue-600" />
                </div>
                <h3 className="text-lg font-bold text-slate-900 mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                  {obj.title}
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">{obj.text}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================ PROBLEM ============================ */
const problems = [
  { icon: Plane, title: 'Travel Challenges', text: 'Tourists struggle to communicate in foreign countries, making travel stressful and limiting cultural experiences.' },
  { icon: GraduationCap, title: 'Educational Challenges', text: 'International students face difficulties understanding lectures and classroom discussions in a foreign language.' },
  { icon: Stethoscope, title: 'Healthcare Issues', text: 'Doctors and patients experience dangerous miscommunication when they do not share a common language.' },
  { icon: Briefcase, title: 'Business Barriers', text: 'International meetings suffer from misunderstandings that impact deals, partnerships, and collaboration.' },
  { icon: Cpu, title: 'Existing Tech Limitations', text: 'Current translation tools require external devices and interrupt the natural flow of conversation.' },
];

export function Problem() {
  return (
    <section id="problem" className="relative py-20 lg:py-32 bg-white overflow-hidden">
      <div className="absolute inset-0 dot-bg opacity-40" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="PROBLEM STATEMENT"
          title={<>Why language barriers <span className="gradient-text">still matter</span></>}
        />

        <div className="grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6 }}
            className="space-y-5 text-slate-600 leading-relaxed text-base lg:text-lg"
          >
            <p>
              Language barriers continue to affect communication worldwide. Whether you're traveling, studying, working, or receiving medical care, not understanding the local language creates friction, misunderstanding, and lost opportunity.
            </p>
            <ul className="space-y-3">
              {[
                'Tourists struggle in foreign countries',
                'Students face difficulties understanding lectures',
                'Healthcare workers experience communication challenges with patients',
                'Businesses encounter misunderstandings during international meetings',
                'Existing translation tools require external devices and interrupt natural communication',
              ].map((line) => (
                <li key={line} className="flex items-start gap-3">
                  <span className="mt-2 w-1.5 h-1.5 rounded-full bg-red-400 flex-shrink-0" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
            <p className="font-semibold text-slate-900 border-l-4 border-blue-500 pl-4 py-1">
              A smarter and more seamless solution is needed.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="space-y-4"
          >
            {problems.map((p, i) => (
              <motion.div
                key={p.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.1 + i * 0.07 }}
                className="flex gap-4 p-5 bg-gradient-to-r from-red-50/50 to-white rounded-2xl border border-red-100/70 card-shadow"
              >
                <div className="w-11 h-11 rounded-xl bg-white border border-red-100 flex items-center justify-center flex-shrink-0">
                  <p.icon className="w-5 h-5 text-red-500" />
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 mb-1" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                    {p.title}
                  </h4>
                  <p className="text-sm text-slate-600 leading-relaxed">{p.text}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ============================ SOLUTION ============================ */
const flow = [
  { icon: Mic, title: 'Voice Input' },
  { icon: Brain, title: 'Speech Recognition' },
  { icon: Zap, title: 'AI Translation' },
  { icon: Cloud, title: 'Cloud Processing' },
  { icon: MonitorSmartphone, title: 'AR Subtitle Generation' },
  { icon: Eye, title: 'Smart Lens Display' },
  { icon: Smile, title: 'User Understanding' },
];

const features = [
  { icon: Mic, title: 'Voice Capture', text: 'Connected microphone device captures spoken language clearly and accurately.' },
  { icon: Zap, title: 'AI Translation', text: 'Deep learning models translate speech between 100+ languages in real time.' },
  { icon: Eye, title: 'AR Display', text: 'Subtle AR projection displays translated subtitles directly inside the contact lens.' },
  { icon: Cloud, title: 'Cloud Processing', text: 'Secure cloud infrastructure powers language databases and AI inference.' },
  { icon: Globe, title: 'Real-Time Communication', text: 'End-to-end latency optimized for natural, flowing conversations.' },
];

export function Solution() {
  return (
    <section id="solution" className="relative py-20 lg:py-32 bg-gradient-to-b from-slate-50 to-white overflow-hidden">
      <div className="absolute top-40 left-0 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl" />
      <div className="absolute bottom-40 right-0 w-96 h-96 bg-cyan-200/20 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeader
          eyebrow="PROPOSED SOLUTION"
          title={<>A smarter way to <span className="gradient-text">understand anyone</span></>}
          description="The AI-Powered Universal Translator Lens captures spoken language, processes it through AI, and projects translated subtitles directly into the user's vision — completely hands-free."
        />

        {/* Flow Diagram */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.6 }}
          className="mb-16 lg:mb-20"
        >
          <div className="bg-white rounded-3xl p-6 lg:p-10 border border-slate-100 card-shadow">
            <h3 className="text-center text-lg lg:text-xl font-bold text-slate-900 mb-8" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              How the System Works
            </h3>
            <div className="flex flex-wrap justify-center items-stretch gap-3 lg:gap-2">
              {flow.map((step, i) => (
                <div key={step.title} className="flex items-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08, duration: 0.4 }}
                    className="flex flex-col items-center text-center min-w-[110px]"
                  >
                    <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-2 shadow-md ${
                      i === flow.length - 1
                        ? 'bg-gradient-to-br from-cyan-500 to-blue-600 text-white shadow-cyan-500/30'
                        : 'bg-gradient-to-br from-blue-50 to-white border border-blue-100 text-blue-600'
                    }`}>
                      <step.icon className="w-6 h-6" />
                    </div>
                    <div className="text-xs font-semibold text-slate-700 px-2">{step.title}</div>
                  </motion.div>
                  {i < flow.length - 1 && (
                    <ArrowDown className="w-4 h-4 text-blue-400 mx-1 hidden sm:block rotate-[-90deg]" />
                  )}
                </div>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Feature Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f, i) => (
            <motion.div
              key={f.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="bg-white rounded-2xl p-6 border border-slate-100 card-shadow card-shadow-hover transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-600 to-cyan-500 flex items-center justify-center mb-4 shadow-lg shadow-blue-500/20">
                <f.icon className="w-6 h-6 text-white" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 mb-2" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                {f.title}
              </h3>
              <p className="text-sm text-slate-600 leading-relaxed">{f.text}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
