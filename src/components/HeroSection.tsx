import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, Download, Github, Linkedin, Mail, RotateCcw, Upload, User } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolio';
import { NeuralCanvas } from './NeuralCanvas';

const PHOTO_STORAGE_KEY = 'et_gunadeep_custom_photo_v1';

export function HeroSection() {
  const [photoSrc, setPhotoSrc] = useState<string>(PERSONAL_INFO.heroImage);
  const [isCustomPhoto, setIsCustomPhoto] = useState(false);
  const [imageError, setImageError] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(PHOTO_STORAGE_KEY);
      if (saved) {
        setPhotoSrc(saved);
        setIsCustomPhoto(true);
      }
    } catch {
      // Ignore storage access errors in restricted environments
    }
  }, []);

  const handlePhotoUpload = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file || !file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoSrc(reader.result);
        setIsCustomPhoto(true);
        setImageError(false);
        try {
          window.localStorage.setItem(PHOTO_STORAGE_KEY, reader.result);
        } catch {
          // Ignore quota limits for very large local uploads
        }
      }
    };
    reader.readAsDataURL(file);
  };

  const handleResetPhoto = () => {
    setPhotoSrc(PERSONAL_INFO.heroImage);
    setIsCustomPhoto(false);
    setImageError(false);
    try {
      window.localStorage.removeItem(PHOTO_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden border-b border-slate-800/70 pt-10 pb-16 sm:pt-14 sm:pb-24"
    >
      <NeuralCanvas />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(37,99,235,0.16),transparent_52%),radial-gradient(ellipse_at_bottom_left,rgba(34,211,238,0.09),transparent_48%)]"
      />

      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Column */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-center lg:col-span-7"
          >
            <p className="text-sm font-medium tracking-[0.12em] text-[#22D3EE]">
              Hello, I&apos;m
            </p>

            <h1 className="mt-3 font-display text-[clamp(2.5rem,5.4vw,4.25rem)] font-bold leading-[1.04] tracking-tight text-white">
              E T Gunadeep
            </h1>

            <p className="mt-4 text-base font-medium text-slate-200 sm:text-lg">
              B.Tech AIML Student <span className="mx-1.5 text-slate-600">·</span> Aspiring AI
              Engineer <span className="mx-1.5 text-slate-600">·</span> Developer
            </p>

            <p className="mt-5 max-w-xl font-display text-lg font-medium text-cyan-200/90 sm:text-xl">
              &ldquo;{PERSONAL_INFO.tagline}&rdquo;
            </p>

            <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-slate-300 sm:text-base">
              Undergraduate in Artificial Intelligence and Machine Learning at REVA University,
              Bengaluru — focused on building practical AI, IoT, and full-stack web software that
              addresses real-world challenges.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#3B82F6]"
              >
                <span>Explore My Projects</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <a
                href={PERSONAL_INFO.resumePath}
                download={PERSONAL_INFO.resumeFileName}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700 bg-[#0B1528]/80 px-5 py-3 text-sm font-semibold text-slate-100 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#22D3EE]/50 hover:text-white"
              >
                <Download className="h-4 w-4 text-[#22D3EE]" />
                <span>Download Resume</span>
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-800 px-5 py-3 text-sm font-semibold text-slate-200 whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-slate-600 hover:bg-[#0B1528]/70 hover:text-white"
              >
                <Mail className="h-4 w-4 text-slate-400" />
                <span>Contact Me</span>
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 border-t border-slate-800/80 pt-6">
              <a
                href={PERSONAL_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-[#22D3EE]"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </a>
              <a
                href={PERSONAL_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-[#22D3EE]"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${PERSONAL_INFO.email}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-[#22D3EE]"
              >
                <Mail className="h-4 w-4" />
                <span>{PERSONAL_INFO.email}</span>
              </a>
            </div>
          </motion.div>

          {/* Right Portrait Showcase Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="surface-glass relative flex h-full min-h-[380px] flex-col overflow-hidden rounded-2xl p-3 sm:min-h-[460px]">
              <div className="relative flex-1 overflow-hidden rounded-xl bg-[#081224]">
                {!imageError ? (
                  <img
                    src={photoSrc}
                    alt="Portrait representing E T Gunadeep, B.Tech AIML Student and Aspiring AI Engineer"
                    referrerPolicy="no-referrer"
                    onError={() => setImageError(true)}
                    className="h-full w-full object-cover object-top"
                  />
                ) : (
                  <div className="flex h-full min-h-[340px] flex-col items-center justify-center bg-gradient-to-br from-[#0B1933] to-[#050B16] p-8 text-center">
                    <div className="flex h-16 w-16 items-center justify-center rounded-full border border-slate-700 bg-[#0D1C36] text-[#22D3EE]">
                      <User className="h-8 w-8" />
                    </div>
                    <p className="mt-4 font-display text-lg font-semibold text-white">
                      E T Gunadeep
                    </p>
                    <p className="mt-1 text-sm text-slate-400">
                      B.Tech AIML · REVA University
                    </p>
                  </div>
                )}

                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#050B16]/90 via-[#050B16]/45 to-transparent"
                />

                <div className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3">
                  <div>
                    <p className="text-sm font-semibold text-white">E T Gunadeep</p>
                    <p className="text-xs text-slate-300">Bengaluru, Karnataka, India</p>
                  </div>

                  <div className="flex items-center gap-1.5">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      onChange={handlePhotoUpload}
                      className="sr-only"
                      id="hero-photo-upload"
                    />
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-1.5 rounded-md border border-slate-600/70 bg-[#050B16]/80 px-2.5 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-sm transition-colors hover:border-[#22D3EE]/60 hover:text-white"
                      title="Upload your own profile photo"
                    >
                      <Upload className="h-3.5 w-3.5 text-[#22D3EE]" />
                      <span>Use Your Photo</span>
                    </button>
                    {isCustomPhoto && (
                      <button
                        type="button"
                        onClick={handleResetPhoto}
                        className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-slate-600/70 bg-[#050B16]/80 text-slate-300 backdrop-blur-sm transition-colors hover:border-slate-400 hover:text-white"
                        aria-label="Reset to default portrait"
                        title="Reset to default portrait"
                      >
                        <RotateCcw className="h-3.5 w-3.5" />
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width Key Academic & Engineering Context Strip Below the Split */}
        <div className="mt-12 grid grid-cols-1 gap-6 border-t border-slate-800/80 pt-8 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <p className="text-xs font-medium text-slate-400">University</p>
            <p className="mt-1 font-display text-base font-semibold text-white">
              REVA University
            </p>
            <p className="mt-0.5 text-xs text-slate-400">Bengaluru, Karnataka</p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-400">Specialization</p>
            <p className="mt-1 font-display text-base font-semibold text-white">
              B.Tech in AIML
            </p>
            <p className="mt-0.5 text-xs text-slate-400">Artificial Intelligence &amp; ML</p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-400">Core Engineering Focus</p>
            <p className="mt-1 font-display text-base font-semibold text-white">
              AI, IoT &amp; Web Apps
            </p>
            <p className="mt-0.5 text-xs text-slate-400">Python · React.js · Supabase</p>
          </div>
          <div>
            <p className="text-xs font-medium text-slate-400">Availability</p>
            <p className="mt-1 font-display text-base font-semibold text-white">
              Open to Opportunities
            </p>
            <p className="mt-0.5 text-xs text-slate-400">Internships · Hackathons · Projects</p>
          </div>
        </div>
      </div>
    </section>
  );
}
