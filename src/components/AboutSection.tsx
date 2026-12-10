import { motion } from 'motion/react';
import { ABOUT_PARAGRAPHS, PERSONAL_INFO } from '../data/portfolio';

const PROFILE_ATTRIBUTES = [
  { label: 'Full Name', value: PERSONAL_INFO.name },
  { label: 'Academic Track', value: 'B.Tech in Artificial Intelligence & Machine Learning' },
  { label: 'Institution', value: PERSONAL_INFO.university },
  { label: 'Location', value: PERSONAL_INFO.location },
  { label: 'Focus Areas', value: 'AI, Machine Learning, Web & Software Development' },
  { label: 'Career Goal', value: 'AI Engineer building practical, innovative solutions' },
];

export function AboutSection() {
  return (
    <section id="about" className="border-b border-slate-800/70 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16"
        >
          {/* Narrative Column */}
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-medium tracking-[0.1em] text-[#22D3EE] tabular-nums">
              01 · Profile
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              About Me
            </h2>

            <div className="mt-7 space-y-4 text-[15px] leading-[1.75] text-slate-300 sm:text-base">
              {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={idx === 0 ? 'text-lg font-medium leading-relaxed text-slate-100' : ''}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          {/* Structured Profile Overview Column */}
          <div className="lg:col-span-5">
            <div className="surface-glass rounded-2xl p-6 sm:p-8">
              <h3 className="font-display text-lg font-semibold text-white">
                Engineering Snapshot
              </h3>
              <p className="mt-1 text-sm text-slate-400">
                Academic background and technical direction.
              </p>

              <dl className="mt-6 divide-y divide-slate-800/80">
                {PROFILE_ATTRIBUTES.map((item) => (
                  <div key={item.label} className="py-3.5 first:pt-0 last:pb-0">
                    <dt className="text-xs font-medium text-slate-400">{item.label}</dt>
                    <dd className="mt-1 text-sm font-medium text-slate-100">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
