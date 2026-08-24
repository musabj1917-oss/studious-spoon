'use client';

import { motion } from 'framer-motion';

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  centered?: boolean;
}

export default function SectionHeading({ title, subtitle, centered = true }: SectionHeadingProps) {
  return (
    <div className={`mb-12 ${centered ? 'text-center' : ''}`}>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
      >
        <div className={`flex items-center gap-4 mb-4 ${centered ? 'justify-center' : ''}`}>
          <div className="h-px w-12 bg-gradient-to-r from-transparent to-amber-500" />
          <span className="text-amber-500 text-sm font-medium tracking-[0.2em] uppercase">
            {subtitle}
          </span>
          <div className="h-px w-12 bg-gradient-to-l from-transparent to-amber-500" />
        </div>
        <h2 className="text-4xl md:text-5xl font-bold text-white">
          {title.split(' ').map((word, i) => (
            <span key={i} className={i % 2 === 1 ? 'text-amber-400' : ''}>
              {word}{' '}
            </span>
          ))}
        </h2>
      </motion.div>
    </div>
  );
}
