import { motion } from 'framer-motion';
import { Lightbulb, Target, Globe2, CheckCircle2 } from 'lucide-react';

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-80px' },
  transition: { duration: 0.6 },
};

const cards = [
  {
    icon: Lightbulb,
    title: 'Project Idea',
    text: 'A smart contact lens with embedded AR display and AI translation to remove language barriers instantly.',
  },
  {
    icon: Target,
    title: 'Purpose',
    text: 'To provide seamless, hands-free communication across languages using cutting-edge wearable AI technology.',
  },
  {
    icon: Globe2,
    title: 'Global Impact',
    text: 'Empowering travelers, students, healthcare workers, and businesses to communicate without boundaries.',
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-20 lg:py-32 bg-white overflow-hidden">
      <div className="absolute inset-0 dot-bg opacity-50" />
      <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-200/20 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <motion.div {...fadeInUp}>
            <div className="relative rounded-3xl overflow-hidden card-shadow">
              <img
                src="/images/global-network.jpg"
                alt="Global communication network connecting people across languages"
                loading="lazy"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-blue-900/20 to-transparent" />
            </div>
          </motion.div>

          <motion.div {...fadeInUp} transition={{ duration: 0.6, delay: 0.1 }}>
            <div className="inline-block px-3 py-1 bg-blue-50 border border-blue-100 rounded-full text-xs font-semibold text-blue-700 mb-4 tracking-wide">
              ABOUT THE PROJECT
            </div>
            <h2 className="text-3xl lg:text-5xl font-bold mb-6 leading-tight" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              Redefining <span className="gradient-text">global communication</span> with AI and AR
            </h2>
            <div className="space-y-4 text-slate-600 leading-relaxed text-base lg:text-lg">
              <p>
                The <strong className="text-slate-900">AI-Powered Universal Translator Lens</strong> is a future technology concept designed to solve communication problems caused by language barriers.
              </p>
              <p>
                Millions of people struggle to communicate while traveling, studying abroad, working internationally, or receiving healthcare services because they do not understand the local language.
              </p>
              <p>
                Current translation applications require users to hold smartphones or use separate devices. These methods interrupt conversations and reduce communication efficiency.
              </p>
              <p>
                This project introduces a <strong className="text-slate-900">smart contact lens</strong> capable of displaying translated subtitles directly inside the user's field of vision — combining <strong className="text-slate-900">AI, AR, cloud computing, speech recognition, and wearable technology</strong> into a seamless communication experience.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mt-16 lg:mt-24">
          {cards.map((card, i) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-white rounded-2xl p-6 lg:p-8 border border-slate-100 card-shadow card-shadow-hover transition-all duration-300"
            >
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center mb-5 shadow-lg shadow-blue-500/20">
                <card.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-3" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                {card.title}
              </h3>
              <p className="text-slate-600 leading-relaxed">{card.text}</p>
              <div className="mt-5 pt-5 border-t border-slate-100 flex items-center gap-2 text-sm font-semibold text-blue-600">
                <CheckCircle2 className="w-4 h-4" />
                Key Project Pillar
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
