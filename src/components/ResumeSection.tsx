import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { Download, Eye, FileText, Printer, X } from 'lucide-react';
import {
  ABOUT_PARAGRAPHS,
  EDUCATION_TIMELINE,
  PERSONAL_INFO,
  PROJECTS,
  SKILL_CATEGORIES,
} from '../data/portfolio';

export function ResumeSection() {
  const [previewOpen, setPreviewOpen] = useState(false);

  useEffect(() => {
    if (!previewOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setPreviewOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [previewOpen]);

  return (
    <section
      id="resume"
      className="border-b border-slate-800/70 bg-[#070F1F]/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="surface-glass rounded-2xl p-7 sm:p-10 lg:p-12"
        >
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-medium tracking-[0.1em] text-[#22D3EE] tabular-nums">
                06 · Curriculum Vitae
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                Explore My Resume
              </h2>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-slate-300 sm:text-base">
                Interested in learning more about my education, technical skills, projects, and
                experience? View or download my resume.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <button
                  type="button"
                  onClick={() => setPreviewOpen(true)}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#3B82F6]"
                >
                  <Eye className="h-4 w-4" />
                  <span>View Resume</span>
                </button>

                <a
                  href={PERSONAL_INFO.resumePath}
                  download={PERSONAL_INFO.resumeFileName}
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700 bg-[#0A1426] px-6 py-3 text-sm font-semibold text-slate-100 whitespace-nowrap shrink-0 transition-colors hover:border-[#22D3EE]/50 hover:text-white"
                >
                  <Download className="h-4 w-4 text-[#22D3EE]" />
                  <span>Download Resume (PDF)</span>
                </a>
              </div>
            </div>

            {/* Clean Document Overview Card */}
            <div className="lg:col-span-5">
              <div className="rounded-xl border border-slate-800 bg-[#060E1E] p-6">
                <div className="flex items-center justify-between gap-3 border-b border-slate-800/80 pb-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 bg-[#0B1933] text-[#22D3EE]">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-mono text-xs font-medium text-white">
                        {PERSONAL_INFO.resumeFileName}
                      </p>
                      <p className="text-xs text-slate-400">PDF Document · Ready for Recruiters</p>
                    </div>
                  </div>
                </div>

                <dl className="mt-4 divide-y divide-slate-800/70 text-xs">
                  <div className="flex items-center justify-between py-2.5">
                    <dt className="text-slate-400">Candidate</dt>
                    <dd className="font-medium text-slate-200">{PERSONAL_INFO.name}</dd>
                  </div>
                  <div className="flex items-center justify-between py-2.5">
                    <dt className="text-slate-400">Degree</dt>
                    <dd className="font-medium text-slate-200">B.Tech AIML (Pursuing)</dd>
                  </div>
                  <div className="flex items-center justify-between py-2.5">
                    <dt className="text-slate-400">Institution</dt>
                    <dd className="font-medium text-slate-200">REVA University</dd>
                  </div>
                  <div className="flex items-center justify-between py-2.5">
                    <dt className="text-slate-400">Highlighted Projects</dt>
                    <dd className="font-medium text-slate-200">AquaSense AI, Campus Finder &amp; more</dd>
                  </div>
                </dl>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Interactive Resume Preview Modal */}
      {previewOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-preview-title"
          onClick={() => setPreviewOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#02060E]/85 p-4 backdrop-blur-md sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="flex max-h-[90vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl border border-slate-700 bg-[#091224]"
          >
            {/* Modal Toolbar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-800 px-5 py-4 sm:px-6">
              <div>
                <h3 id="resume-preview-title" className="font-display text-base font-bold text-white">
                  {PERSONAL_INFO.resumeFileName}
                </h3>
                <p className="text-xs text-slate-400">Formatted Resume Preview</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0D1A31] px-3 py-1.5 text-xs font-semibold text-slate-200 transition-colors hover:text-white"
                >
                  <Printer className="h-3.5 w-3.5" />
                  <span>Print</span>
                </button>
                <a
                  href={PERSONAL_INFO.resumePath}
                  download={PERSONAL_INFO.resumeFileName}
                  className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#2563EB] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#3B82F6]"
                >
                  <Download className="h-3.5 w-3.5" />
                  <span>Download PDF</span>
                </a>
                <button
                  type="button"
                  onClick={() => setPreviewOpen(false)}
                  aria-label="Close resume preview"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-700 bg-[#0D1A31] text-slate-300 transition-colors hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Clean Printable Resume Paper Sheet */}
            <div className="overflow-y-auto bg-[#060C18] p-4 sm:p-8">
              <div className="mx-auto max-w-3xl rounded-xl bg-white p-6 text-slate-900 shadow-xl sm:p-10">
                <header className="border-b border-slate-200 pb-5">
                  <h4 className="font-display text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
                    {PERSONAL_INFO.name}
                  </h4>
                  <p className="mt-1 text-sm font-medium text-slate-700">
                    {PERSONAL_INFO.fullTitle}
                  </p>
                  <p className="mt-2 text-xs text-slate-600">
                    {PERSONAL_INFO.location} · {PERSONAL_INFO.phoneDisplay} · {PERSONAL_INFO.email}
                  </p>
                  <p className="mt-1 text-xs text-blue-700">
                    github.com/gunadeepgunadeep9-alt · linkedin.com/in/et-gunadeep-aa43
                  </p>
                </header>

                <div className="mt-6 space-y-6 text-sm">
                  <section>
                    <h5 className="font-display text-xs font-bold tracking-[0.12em] text-blue-800 uppercase">
                      Profile Summary
                    </h5>
                    <p className="mt-2 leading-relaxed text-slate-700">
                      {ABOUT_PARAGRAPHS[0]} {ABOUT_PARAGRAPHS[2]} {ABOUT_PARAGRAPHS[4]}
                    </p>
                  </section>

                  <section>
                    <h5 className="font-display text-xs font-bold tracking-[0.12em] text-blue-800 uppercase">
                      Education
                    </h5>
                    <div className="mt-2.5 space-y-3">
                      {EDUCATION_TIMELINE.map((edu) => (
                        <div key={edu.id} className="flex flex-col justify-between sm:flex-row">
                          <div>
                            <p className="font-semibold text-slate-900">
                              {edu.degree}
                              {edu.specialization ? ` — ${edu.specialization}` : ''}
                            </p>
                            <p className="text-xs text-slate-600">
                              {edu.institution}, {edu.location}
                            </p>
                          </div>
                          <p className="text-xs font-medium text-slate-500">{edu.status}</p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section>
                    <h5 className="font-display text-xs font-bold tracking-[0.12em] text-blue-800 uppercase">
                      Technical Skills
                    </h5>
                    <div className="mt-2.5 space-y-1.5 text-xs text-slate-700">
                      {SKILL_CATEGORIES.map((cat) => (
                        <p key={cat.id}>
                          <span className="font-semibold text-slate-900">{cat.title}: </span>
                          {cat.skills.map((s) => s.name).join(', ')}
                        </p>
                      ))}
                    </div>
                  </section>

                  <section>
                    <h5 className="font-display text-xs font-bold tracking-[0.12em] text-blue-800 uppercase">
                      Projects
                    </h5>
                    <div className="mt-2.5 space-y-4">
                      {PROJECTS.map((proj) => (
                        <div key={proj.id}>
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <p className="font-semibold text-slate-900">
                              {proj.title} — <span className="font-normal text-slate-700">{proj.subtitle}</span>
                            </p>
                            <span className="font-mono text-[11px] text-slate-500">
                              {proj.technologies.join(' · ')}
                            </span>
                          </div>
                          <p className="mt-1 text-xs leading-relaxed text-slate-700">
                            {proj.summary}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
