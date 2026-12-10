import { motion } from 'motion/react';
import { ArrowDownRight, Download, Github, Linkedin, Mail } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';
import { NeuralCanvas } from './NeuralCanvas';

export function HeroSection() {
  return (
    <section
      id="home"
      className="relative isolate overflow-hidden border-b border-[#DBEAFE] bg-gradient-to-b from-[#FFFFFF] via-[#F7FBFF] to-[#F0F8FF] pt-10 pb-16 sm:pt-14 sm:pb-24"
    >
      <NeuralCanvas />

      {/* Subtle floating light-blue geometric accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-6%] h-96 w-96 rounded-full bg-[#38BDF8]/14 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-[-6%] h-80 w-80 rounded-full bg-[#7DD3FC]/18 blur-3xl"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <p className="text-sm font-semibold tracking-[0.12em] text-[#2563EB]">
              Hello, I&apos;m
            </p>

            <h1 className="mt-3 font-display text-[clamp(2.5rem,5.4vw,4.25rem)] font-bold leading-[1.04] tracking-tight text-[#0F172A]">
              E T Gunadeep
            </h1>

            <p className="mt-4 text-base font-medium text-[#334155] sm:text-lg">
              B.Tech AIML Student <span className="mx-1.5 text-[#7DD3FC]">·</span> Aspiring AI
              Engineer <span className="mx-1.5 text-[#7DD3FC]">·</span> Developer
            </p>

            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-[#475569] sm:text-base">
              {PERSONAL_INFO.heroIntro}
            </p>

            <p className="mt-3 max-w-xl font-display text-lg font-semibold text-[#2563EB] sm:text-xl">
              &ldquo;{PERSONAL_INFO.tagline}&rdquo;
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-sm transition-colors duration-150 hover:bg-[#1D4ED8]"
              >
                <span>Explore My Projects</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href={PERSONAL_INFO.resumePath}
                download={PERSONAL_INFO.resumeFileName}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#BAE6FD] bg-white px-5 py-3 text-sm font-semibold text-[#0F172A] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#38BDF8] hover:bg-[#F0F8FF]"
              >
                <Download className="h-4 w-4 text-[#2563EB]" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#DBEAFE] bg-[#F0F8FF]/80 px-5 py-3 text-sm font-semibold text-[#1E3A8A] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#7DD3FC] hover:bg-[#E0F2FE]"
              >
                <Mail className="h-4 w-4 text-[#2563EB]" />
                <span>Contact Me</span>
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-[#DBEAFE] pt-6">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#475569] transition-colors hover:text-[#2563EB]"
              >
                <Github className="h-4 w-4 text-[#2563EB]" />
                <span>GitHub</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#475569] transition-colors hover:text-[#2563EB]"
              >
                <Linkedin className="h-4 w-4 text-[#2563EB]" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-[#475569] transition-colors hover:text-[#2563EB]"
              >
                <Mail className="h-4 w-4 text-[#2563EB]" />
                <span>{PERSONAL_INFO.email}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Original Photograph Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="flex justify-center lg:col-span-5 lg:justify-end"
          >
            <div className="profile-frame-glow w-full max-w-[380px] overflow-hidden rounded-2xl bg-white p-2.5">
              <div className="aspect-[3/4] w-full overflow-hidden rounded-xl bg-[#F0F8FF]">
                <img
                  src={PERSONAL_INFO.profilePhotoPath}
                  alt="E T Gunadeep — B.Tech AIML Student and Aspiring AI Engineer"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Academic & Engineering Overview Strip */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-[#DBEAFE] pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-[#64748B]">University</p>
            <p className="mt-1 font-display text-base font-semibold text-[#0F172A]">
              REVA University
            </p>
            <p className="mt-0.5 text-xs text-[#64748B]">Bengaluru, Karnataka</p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#64748B]">Specialization</p>
            <p className="mt-1 font-display text-base font-semibold text-[#0F172A]">
              B.Tech in AIML
            </p>
            <p className="mt-0.5 text-xs text-[#64748B]">Artificial Intelligence &amp; ML</p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#64748B]">Core Focus</p>
            <p className="mt-1 font-display text-base font-semibold text-[#0F172A]">
              AI, IoT &amp; Web Apps
            </p>
            <p className="mt-0.5 text-xs text-[#64748B]">Python · React.js · Supabase</p>
          </div>
          <div>
            <p className="text-xs font-medium text-[#64748B]">Availability</p>
            <p className="mt-1 font-display text-base font-semibold text-[#0F172A]">
              Open to Opportunities
            </p>
            <p className="mt-0.5 text-xs text-[#64748B]">Internships · Hackathons · Projects</p>
          </div>
        </div>
      </div>
    </section>
  );
}
