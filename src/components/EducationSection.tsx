import { motion } from 'motion/react';
import { GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION_TIMELINE } from '../data/portfolio';

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-b border-slate-800/70 bg-[#070F1F]/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-[0.1em] text-[#22D3EE] tabular-nums">
            02 · Academic Journey
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Education
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-slate-400 sm:text-base">
            Foundational schooling in Hindupur leading into undergraduate specialization in
            Artificial Intelligence and Machine Learning in Bengaluru.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative mt-12 pl-7 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[11px] w-px bg-gradient-to-b from-[#22D3EE] via-[#2563EB]/60 to-slate-800 sm:left-[15px]"
          />

          <ol className="space-y-8">
            {EDUCATION_TIMELINE.map((item, idx) => {
              const isCurrent = item.status === 'Currently Pursuing';
              return (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.08,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="relative"
                >
                  {/* Timeline Node */}
                  <span
                    aria-hidden="true"
                    className={`absolute -left-7 top-6 flex h-6 w-6 items-center justify-center rounded-full border sm:-left-10 sm:h-8 sm:w-8 ${
                      isCurrent
                        ? 'border-[#22D3EE] bg-[#07182E] text-[#22D3EE]'
                        : 'border-slate-700 bg-[#0A1324] text-slate-400'
                    }`}
                  >
                    <GraduationCap className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </span>

                  <div className="surface-glass rounded-2xl p-6 sm:p-8">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400">
                        <span className="font-mono text-[#22D3EE] tabular-nums">{item.index}</span>
                        <span aria-hidden="true">·</span>
                        <span>{item.level}</span>
                        <span aria-hidden="true">·</span>
                        <span className={isCurrent ? 'text-cyan-300 font-semibold' : 'text-slate-400'}>
                          {item.status}
                        </span>
                      </div>

                      <div className="inline-flex items-center gap-1.5 text-xs text-slate-400">
                        <MapPin className="h-3.5 w-3.5 text-slate-500" />
                        <span>{item.location}</span>
                      </div>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold text-white sm:text-2xl">
                      {item.degree}
                    </h3>

                    <p className="mt-1 text-base font-medium text-slate-200">{item.institution}</p>

                    {item.specialization && (
                      <p className="mt-3 border-t border-slate-800/80 pt-3 text-sm text-slate-300">
                        <span className="text-slate-400">Specialization: </span>
                        <span className="font-medium text-cyan-200">{item.specialization}</span>
                      </p>
                    )}
                  </div>
                </motion.li>
              );
            })}
          </ol>
        </div>
      </div>
    </section>
  );
}
