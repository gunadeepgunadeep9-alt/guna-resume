import { motion } from 'motion/react';
import { Compass, Target } from 'lucide-react';
import { ABOUT_PARAGRAPHS, PERSONAL_INFO } from '../data/portfolio';

const PROFILE_ATTRIBUTES = [
  { label: 'Full Name', value: PERSONAL_INFO.name },
  { label: 'Academic Track', value: 'B.Tech in Artificial Intelligence & Machine Learning' },
  { label: 'Institution', value: PERSONAL_INFO.university },
  { label: 'Location', value: PERSONAL_INFO.location },
];

export function AboutSection() {
  return (
    <section id="about" className="border-b border-[#DBEAFE] bg-[#FFFFFF] py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.12 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-mono text-xs font-medium tracking-[0.1em] text-[#2563EB] tabular-nums">
            01 · Profile
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
            About Me
          </h2>

          <div className="mt-10 grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Photo & Quick Info Card Column */}
            <div className="space-y-6 lg:col-span-5">
              <div className="surface-glass mx-auto max-w-[380px] overflow-hidden rounded-2xl p-2.5 lg:mx-0 lg:max-w-none">
                <div className="aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#F0F8FF]">
                  <img
                    src={PERSONAL_INFO.profilePhotoPath}
                    alt="Original photograph of E T Gunadeep"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover object-top"
                  />
                </div>
              </div>

              <div className="surface-glass rounded-2xl p-6">
                <dl className="divide-y divide-[#DBEAFE]">
                  {PROFILE_ATTRIBUTES.map((item) => (
                    <div key={item.label} className="py-3 first:pt-0 last:pb-0">
                      <dt className="text-xs font-medium text-[#64748B]">{item.label}</dt>
                      <dd className="mt-0.5 text-sm font-semibold text-[#0F172A]">{item.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Right Narrative + Interests & Goals Column */}
            <div className="lg:col-span-7">
              <div className="space-y-4 text-[15px] leading-[1.78] text-[#475569] sm:text-base">
                {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
                  <p
                    key={idx}
                    className={
                      idx === 0 ? 'text-lg font-semibold leading-relaxed text-[#0F172A]' : ''
                    }
                  >
                    {paragraph}
                  </p>
                ))}
              </div>

              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="rounded-2xl border border-[#DBEAFE] bg-[#F0F8FF]/70 p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#BAE6FD] bg-white text-[#2563EB]">
                    <Compass className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-[#0F172A]">
                    Technical Interests
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    Artificial Intelligence, Machine Learning, Web Development, Internet of Things
                    (IoT), and practical software engineering.
                  </p>
                </div>

                <div className="rounded-2xl border border-[#DBEAFE] bg-[#F0F8FF]/70 p-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#BAE6FD] bg-white text-[#2563EB]">
                    <Target className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-display text-base font-bold text-[#0F172A]">
                    Career Goal
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    Grow into a skilled AI Engineer building intelligent, reliable, and impactful
                    technology solutions for real-world needs.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
