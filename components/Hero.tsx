'use client';

import { motion } from 'framer-motion';

interface HeroProps {
  profileCount: number;
}

export function Hero({ profileCount }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-gray-50 via-brand-green-50/40 to-brand-blue-50/30 dark:from-gray-950 dark:via-brand-green-950/20 dark:to-brand-blue-950/20 py-20 lg:py-28">
      {/* Decorative blobs */}
      <div className="absolute -top-32 -right-32 w-[500px] h-[500px] bg-brand-green-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-32 -left-32 w-[500px] h-[500px] bg-brand-blue-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[200px] bg-brand-green-300/5 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <span className="inline-flex items-center gap-2 px-4 py-1.5 text-xs font-semibold tracking-widest text-brand-green-700 dark:text-brand-green-400 bg-brand-green-100 dark:bg-brand-green-900/30 rounded-full uppercase mb-6 border border-brand-green-200 dark:border-brand-green-800">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-green-500 animate-pulse"></span>
            {profileCount} Professionals &amp; Growing
          </span>
        </motion.div>

        {/* Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl font-extrabold leading-[1.1] text-gray-900 dark:text-white mb-6 tracking-tight"
        >
          Discover the world&apos;s leading{' '}
          <span className="gradient-text block sm:inline">ESG &amp; Climate</span>{' '}
          professionals
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="max-w-2xl mx-auto text-lg sm:text-xl text-gray-500 dark:text-gray-400 mb-10 leading-relaxed"
        >
          From climate risk analysts and carbon market experts to net zero strategists and biodiversity specialists — find and connect with the people driving the transition.
        </motion.p>

        {/* Domain pills */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="flex flex-wrap justify-center gap-2 mb-10"
        >
          {['Climate Risk', 'Net Zero Strategy', 'Carbon Markets', 'ESG Reporting', 'Sustainable Finance', 'Climate Tech', 'Nature & Biodiversity'].map((tag) => (
            <span
              key={tag}
              className="px-3 py-1 text-xs font-medium rounded-full bg-white/70 dark:bg-white/5 border border-gray-200 dark:border-gray-700 text-gray-600 dark:text-gray-400 backdrop-blur-sm"
            >
              {tag}
            </span>
          ))}
        </motion.div>

        {/* Stats row */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="flex flex-wrap justify-center gap-8 text-sm text-gray-500 dark:text-gray-500"
        >
          {[
            { value: `${profileCount}+`, label: 'Professionals' },
            { value: '9', label: 'ESG Domains' },
            { value: '6', label: 'Regions' },
            { value: '100%', label: 'Free' },
          ].map(({ value, label }) => (
            <div key={label} className="text-center">
              <div className="text-2xl font-bold gradient-text">{value}</div>
              <div className="text-xs mt-0.5">{label}</div>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
