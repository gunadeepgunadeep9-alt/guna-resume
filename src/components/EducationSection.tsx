import { motion } from 'motion/react';
import { GraduationCap, MapPin } from 'lucide-react';
import { EDUCATION_TIMELINE } from '../data/portfolio';

export function EducationSection() {
  return (
    <section
      id="education"
      className="border-b border-[#DBEAFE] bg-[#F0F8FF] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-[0.1em] text-[#2563EB] tabular-nums">
            02 · Academic Journey
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            My Education
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#64748B] sm:text-base">
            Foundational schooling in Hindupur leading into undergraduate specialization in
            Artificial Intelligence and Machine Learning in Bengaluru.
          </p>
        </div>

        {/* Vertical Timeline */}
        <div className="relative mt-12 pl-7 sm:pl-10">
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[11px] w-px bg-gradient-to-b from-[#2563EB] via-[#38BDF8] to-[#BAE6FD] sm:left-[15px]"
          />

          <ol className="space-y-7">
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
                        ? 'border-[#2563EB] bg-[#2563EB] text-white shadow-sm'
                        : 'border-[#7DD3FC] bg-white text-[#2563EB]'
                    }`}
                  >
                    <GraduationCap className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                  </span>

                  <div className="surface-glass-interactive rounded-2xl p-6 sm:p-8">
                    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-baseline">
                      <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#64748B]">
                        <span className="font-mono font-semibold text-[#2563EB] tabular-nums">
                          {item.index}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{item.level}</span>
                        <span aria-hidden="true">·</span>
                        <span
                          className={
                            isCurrent ? 'font-semibold text-[#2563EB]' : 'text-[#64748B]'
                          }
                        >
                          {item.status}
                        </span>
                      </div>

                      <div className="inline-flex items-center gap-1.5 text-xs text-[#64748B]">
                        <MapPin className="h-3.5 w-3.5 text-[#38BDF8]" />
                        <span>{item.location}</span>
                      </div>
                    </div>

                    <h3 className="mt-3 font-display text-xl font-bold text-[#0F172A] sm:text-2xl">
                      {item.degree}
                    </h3>

                    <p className="mt-1 text-base font-medium text-[#334155]">{item.institution}</p>

                    {item.specialization && (
                      <p className="mt-3 border-t border-[#DBEAFE] pt-3 text-sm text-[#475569]">
                        <span className="text-[#64748B]">Specialization: </span>
                        <span className="font-semibold text-[#2563EB]">{item.specialization}</span>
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
