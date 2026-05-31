import { motion } from 'framer-motion';
import { ArrowRight, Globe, Mic, Eye, Languages, Sparkles } from 'lucide-react';

const stats = [
  { icon: Languages, value: '100+', label: 'Languages Supported' },
  { icon: Globe, value: 'Real-Time', label: 'Translation Speed' },
  { icon: Mic, value: 'AI Powered', label: 'Speech Recognition' },
  { icon: Eye, value: 'AR Display', label: 'Subtitle Vision' },
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-screen pt-24 lg:pt-28 pb-16 overflow-hidden bg-gradient-to-b from-white via-blue-50/40 to-white"
    >
      {/* Background decorations */}
      <div className="absolute inset-0 grid-bg opacity-40" />
      <div className="absolute top-20 -left-20 w-96 h-96 bg-blue-300/20 rounded-full blur-3xl" />
      <div className="absolute bottom-20 -right-20 w-96 h-96 bg-cyan-300/20 rounded-full blur-3xl" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-blue-100 rounded-full shadow-sm mb-6"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
              </span>
              <span className="text-xs font-semibold text-slate-700 tracking-wide">
                FUTURE TECHNOLOGY · IQRA UNIVERSITY
              </span>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-bold leading-[1.05] tracking-tight mb-6" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
              AI-Powered
              <br />
              <span className="gradient-text">Universal</span>
              <br />
              Translator Lens
            </h1>

            <p className="text-lg lg:text-xl text-slate-600 leading-relaxed mb-8 max-w-xl">
              A future communication technology that translates spoken language into real-time subtitles directly inside the user's field of vision.
            </p>

            <div className="flex flex-col sm:flex-row gap-3 mb-10">
              <a
                href="#about"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-gradient-to-r from-blue-600 to-blue-500 text-white font-semibold rounded-xl hover:shadow-xl hover:shadow-blue-500/30 hover:-translate-y-0.5 transition-all"
              >
                Explore Project
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href="#solution"
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-white border border-slate-200 text-slate-800 font-semibold rounded-xl hover:border-blue-300 hover:bg-blue-50/40 transition-all"
              >
                Learn More
              </a>
            </div>

            <p className="text-sm text-slate-500 max-w-md leading-relaxed">
              The AI-Powered Universal Translator Lens is a futuristic smart contact lens designed to remove language barriers by translating spoken conversations into subtitles displayed directly within the user's vision.
            </p>
          </motion.div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative aspect-square max-w-lg mx-auto">
              {/* Glow background */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-400/20 via-cyan-300/20 to-transparent rounded-full blur-3xl" />

              {/* Animated rings */}
              <div className="absolute inset-8 rounded-full border-2 border-blue-200/60 animate-pulse-ring" />
              <div className="absolute inset-16 rounded-full border border-cyan-200/60 animate-pulse-ring" style={{ animationDelay: '1s' }} />

              {/* Main image */}
              <div className="relative animate-float">
                <img
                  src="/images/hero-lens.jpg"
                  alt="AI-Powered Universal Translator Lens — Smart contact lens concept"
                  loading="lazy"
                  className="w-full h-full object-cover rounded-3xl shadow-2xl shadow-blue-500/20"
                />
              </div>

              {/* Floating cards */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.8 }}
                className="absolute -left-4 top-10 bg-white rounded-2xl shadow-xl px-4 py-3 flex items-center gap-3 border border-slate-100"
              >
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-xs text-slate-500">AI Translation</div>
                  <div className="text-sm font-bold text-slate-900">Active</div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 }}
                className="absolute -right-4 bottom-20 bg-white rounded-2xl shadow-xl px-4 py-3 border border-slate-100"
              >
                <div className="text-xs text-slate-500 mb-1">Live Subtitle</div>
                <div className="text-sm font-bold text-slate-900">こんにちは世界</div>
                <div className="text-xs text-blue-600">→ Hello World</div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 mt-16 lg:mt-24"
        >
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 + i * 0.1 }}
              className="bg-white rounded-2xl p-5 lg:p-6 border border-slate-100 card-shadow card-shadow-hover transition-all duration-300"
            >
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-50 to-cyan-50 flex items-center justify-center mb-3 border border-blue-100">
                <stat.icon className="w-5 h-5 text-blue-600" />
              </div>
              <div className="text-2xl lg:text-3xl font-bold text-slate-900 mb-1" style={{ fontFamily: 'Space Grotesk, sans-serif' }}>
                {stat.value}
              </div>
              <div className="text-xs lg:text-sm text-slate-500">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
