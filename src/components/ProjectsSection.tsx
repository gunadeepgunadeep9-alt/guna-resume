import { useEffect, useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, ExternalLink, FolderGit2, Github, Layers, X } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';

const PROJECT_FILTERS = ['All', 'AI & IoT', 'Web Applications', 'Software & UI'] as const;

function ProjectImage({
  src,
  alt,
  title,
  aspectClass,
}: {
  src: string;
  alt: string;
  title: string;
  aspectClass: string;
}) {
  const [failed, setFailed] = useState(false);

  return (
    <div className={`relative w-full overflow-hidden rounded-xl bg-[#081326] ${aspectClass}`}>
      {!failed ? (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="h-full w-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
        />
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#0D1E3A] to-[#060E1E] p-6 text-center">
          <Layers className="h-8 w-8 text-[#22D3EE]" />
          <p className="mt-3 font-display text-base font-semibold text-white">{title}</p>
        </div>
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#050B16]/70 via-transparent to-transparent"
      />
    </div>
  );
}

export function ProjectsSection() {
  const [filter, setFilter] = useState<(typeof PROJECT_FILTERS)[number]>('All');
  const [activeProject, setActiveProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    filter === 'All' ? PROJECTS : PROJECTS.filter((project) => project.category === filter);

  useEffect(() => {
    if (!activeProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeProject]);

  return (
    <section
      id="projects"
      className="border-b border-slate-800/70 bg-[#070F1F]/60 py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-[0.1em] text-[#22D3EE] tabular-nums">
              04 · Selected Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              My Projects
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-slate-400 sm:text-base">
              Real-world AI, IoT, and web applications built and published on GitHub. Select any
              project to inspect its architecture and verified features.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-slate-800 bg-[#0A1324] p-1"
          >
            {PROJECT_FILTERS.map((tab) => (
              <button
                key={tab}
                type="button"
                role="tab"
                aria-selected={filter === tab}
                onClick={() => setFilter(tab)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  filter === tab
                    ? 'bg-[#2563EB] text-white'
                    : 'text-slate-400 hover:text-slate-100'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Symmetrical 2 Featured + 3 Standard Bento Showcase Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {filteredProjects.map((project, idx) => {
            const isFeatured = Boolean(project.featured) && filter === 'All';
            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.12 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className={`group surface-glass-interactive flex flex-col overflow-hidden rounded-2xl p-4 sm:p-5 ${
                  isFeatured ? 'lg:col-span-6' : 'lg:col-span-4'
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveProject(project)}
                  className="block w-full text-left focus-visible:rounded-xl"
                  aria-label={`Inspect details for ${project.title}`}
                >
                  <ProjectImage
                    src={project.image}
                    alt={project.imageAlt}
                    title={project.title}
                    aspectClass={isFeatured ? 'aspect-[16/9]' : 'aspect-[4/3]'}
                  />
                </button>

                <div className="mt-5 flex flex-1 flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-medium text-slate-400">
                      <span className="text-[#22D3EE]">{project.category}</span>
                      {project.featured && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-slate-200">Featured Project</span>
                        </>
                      )}
                    </div>

                    <h3 className="mt-2 font-display text-xl font-bold text-white sm:text-2xl">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="text-left transition-colors hover:text-[#22D3EE]"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="mt-1 text-sm font-medium text-slate-300">{project.subtitle}</p>

                    <p className="mt-3 text-sm leading-relaxed text-slate-400">{project.summary}</p>

                    {/* Clean Unboxed Technology Metadata */}
                    <p className="mt-4 font-mono text-xs leading-relaxed text-slate-300">
                      {project.technologies.join(' · ')}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-slate-800/80 pt-4">
                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#2563EB] px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#3B82F6]"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        <span>{project.liveDemoLabel || 'View Live Demo'}</span>
                      </a>
                    )}

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex min-h-[40px] items-center gap-1.5 rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors ${
                        project.liveDemoUrl
                          ? 'border border-slate-700 bg-[#0A1426] text-slate-200 hover:border-[#22D3EE]/50 hover:text-white'
                          : 'bg-[#2563EB] text-white hover:bg-[#3B82F6]'
                      }`}
                    >
                      <Github className="h-3.5 w-3.5" />
                      <span>{project.githubLabel || 'View Source Code'}</span>
                    </a>

                    {project.secondaryGithubUrl && (
                      <a
                        href={project.secondaryGithubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-700 bg-[#0A1426] px-3.5 py-2 text-xs font-semibold text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:border-[#22D3EE]/50 hover:text-white"
                      >
                        <FolderGit2 className="h-3.5 w-3.5 text-[#22D3EE]" />
                        <span>{project.secondaryGithubLabel || 'Earlier Repo'}</span>
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="ml-auto inline-flex min-h-[40px] items-center gap-1 text-xs font-semibold text-slate-300 whitespace-nowrap shrink-0 transition-colors hover:text-[#22D3EE]"
                    >
                      <span>Details</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Project Lightbox / Detail Modal */}
      {activeProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          onClick={() => setActiveProject(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#02060E]/85 p-4 backdrop-blur-md sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="surface-glass max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl p-5 sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-medium text-[#22D3EE]">{activeProject.category}</p>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl"
                >
                  {activeProject.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-slate-300">{activeProject.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-slate-700 bg-[#0A1324] text-slate-300 transition-colors hover:border-slate-500 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="mt-6">
              <ProjectImage
                src={activeProject.image}
                alt={activeProject.imageAlt}
                title={activeProject.title}
                aspectClass="aspect-[16/9]"
              />
            </div>

            <p className="mt-6 text-[15px] leading-relaxed text-slate-300">
              {activeProject.summary}
            </p>

            <div className="mt-6 border-t border-slate-800 pt-5">
              <h4 className="font-display text-sm font-semibold text-white">
                Key Implemented Features
              </h4>
              <ul className="mt-3 space-y-2.5">
                {activeProject.verifiedHighlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#22D3EE]" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-slate-800 pt-5">
              <h4 className="font-display text-sm font-semibold text-white">Technologies Used</h4>
              <p className="mt-2 font-mono text-xs text-cyan-200/90">
                {activeProject.technologies.join(' · ')}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-slate-800 pt-5">
              <a
                href={activeProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#3B82F6]"
              >
                <Github className="h-4 w-4" />
                <span>{activeProject.githubLabel || 'View Repository'}</span>
              </a>

              {activeProject.secondaryGithubUrl && (
                <a
                  href={activeProject.secondaryGithubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700 bg-[#0A1324] px-5 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-[#22D3EE]/60"
                >
                  <FolderGit2 className="h-4 w-4 text-[#22D3EE]" />
                  <span>{activeProject.secondaryGithubLabel}</span>
                </a>
              )}

              {activeProject.liveDemoUrl && (
                <a
                  href={activeProject.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-slate-700 bg-[#0A1324] px-5 py-2.5 text-sm font-semibold text-slate-100 transition-colors hover:border-[#22D3EE]/60"
                >
                  <ExternalLink className="h-4 w-4 text-[#22D3EE]" />
                  <span>{activeProject.liveDemoLabel || 'Open Live Demo'}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
