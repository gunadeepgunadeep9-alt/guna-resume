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
    <div
      className={`relative w-full overflow-hidden rounded-xl border border-[#DBEAFE] bg-[#F0F8FF] ${aspectClass}`}
    >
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
        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#E0F2FE] to-[#F0F8FF] p-6 text-center">
          <Layers className="h-8 w-8 text-[#2563EB]" />
          <p className="mt-3 font-display text-base font-semibold text-[#0F172A]">{title}</p>
        </div>
      )}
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
      className="border-b border-[#DBEAFE] bg-[#F0F8FF] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-[0.1em] text-[#2563EB] tabular-nums">
              04 · Selected Work
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F172A] sm:text-4xl">
              My Featured Projects
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#64748B] sm:text-base">
              Five verified AI, IoT, and web software projects with AquaSense AI and Campus
              Facility Finder highlighted at the top. Select any card to explore its architecture.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 rounded-xl border border-[#DBEAFE] bg-white p-1"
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
                    ? 'bg-[#2563EB] text-white shadow-sm'
                    : 'text-[#475569] hover:text-[#0F172A]'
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
                  aria-label={`Explore ${project.title}`}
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
                    <div className="flex items-center gap-2 text-xs font-medium text-[#64748B]">
                      <span className="font-semibold text-[#2563EB]">{project.category}</span>
                      {project.featured && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[#0F172A]">Featured</span>
                        </>
                      )}
                    </div>

                    <h3 className="mt-2 font-display text-xl font-bold text-[#0F172A] sm:text-2xl">
                      <button
                        type="button"
                        onClick={() => setActiveProject(project)}
                        className="text-left transition-colors hover:text-[#2563EB]"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="mt-1 text-sm font-medium text-[#334155]">{project.subtitle}</p>

                    <p className="mt-3 text-sm leading-relaxed text-[#64748B]">{project.summary}</p>

                    {/* Clean Unboxed Technology Metadata */}
                    <p className="mt-4 font-mono text-xs leading-relaxed text-[#2563EB]">
                      {project.technologies.join(' · ')}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[#DBEAFE] pt-4">
                    {project.liveDemoUrl && (
                      <a
                        href={project.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#2563EB] px-3.5 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 shadow-sm transition-colors hover:bg-[#1D4ED8]"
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
                          ? 'border border-[#BAE6FD] bg-[#F0F8FF] text-[#0F172A] hover:border-[#38BDF8] hover:text-[#2563EB]'
                          : 'bg-[#2563EB] text-white shadow-sm hover:bg-[#1D4ED8]'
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
                        className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg border border-[#BAE6FD] bg-[#F0F8FF] px-3.5 py-2 text-xs font-semibold text-[#0F172A] whitespace-nowrap shrink-0 transition-colors hover:border-[#38BDF8] hover:text-[#2563EB]"
                      >
                        <FolderGit2 className="h-3.5 w-3.5 text-[#2563EB]" />
                        <span>{project.secondaryGithubLabel || 'Earlier Repo'}</span>
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={() => setActiveProject(project)}
                      className="ml-auto inline-flex min-h-[40px] items-center gap-1 text-xs font-semibold text-[#2563EB] whitespace-nowrap shrink-0 transition-colors hover:text-[#1D4ED8]"
                    >
                      <span>Explore Project</span>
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F172A]/45 p-4 backdrop-blur-sm sm:p-6"
        >
          <div
            onClick={(event) => event.stopPropagation()}
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#DBEAFE] bg-white p-5 shadow-2xl sm:p-8"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold text-[#2563EB]">{activeProject.category}</p>
                <h3
                  id="project-modal-title"
                  className="mt-1 font-display text-2xl font-bold text-[#0F172A] sm:text-3xl"
                >
                  {activeProject.title}
                </h3>
                <p className="mt-1 text-sm font-medium text-[#475569]">{activeProject.subtitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project details"
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#DBEAFE] bg-[#F0F8FF] text-[#475569] transition-colors hover:border-[#7DD3FC] hover:text-[#0F172A]"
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

            <p className="mt-6 text-[15px] leading-relaxed text-[#475569]">
              {activeProject.summary}
            </p>

            <div className="mt-6 border-t border-[#DBEAFE] pt-5">
              <h4 className="font-display text-sm font-semibold text-[#0F172A]">
                Key Implemented Features
              </h4>
              <ul className="mt-3 space-y-2.5">
                {activeProject.verifiedHighlights.map((highlight) => (
                  <li key={highlight} className="flex items-start gap-2.5 text-sm text-[#475569]">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 border-t border-[#DBEAFE] pt-5">
              <h4 className="font-display text-sm font-semibold text-[#0F172A]">
                Technologies Used
              </h4>
              <p className="mt-2 font-mono text-xs text-[#2563EB]">
                {activeProject.technologies.join(' · ')}
              </p>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-3 border-t border-[#DBEAFE] pt-5">
              {activeProject.liveDemoUrl && (
                <a
                  href={activeProject.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1D4ED8]"
                >
                  <ExternalLink className="h-4 w-4" />
                  <span>{activeProject.liveDemoLabel || 'View Live Demo'}</span>
                </a>
              )}

              <a
                href={activeProject.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex min-h-[44px] items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-colors ${
                  activeProject.liveDemoUrl
                    ? 'border border-[#BAE6FD] bg-[#F0F8FF] text-[#0F172A] hover:border-[#38BDF8] hover:text-[#2563EB]'
                    : 'bg-[#2563EB] text-white hover:bg-[#1D4ED8]'
                }`}
              >
                <Github className="h-4 w-4" />
                <span>{activeProject.githubLabel || 'View Source Code'}</span>
              </a>

              {activeProject.secondaryGithubUrl && (
                <a
                  href={activeProject.secondaryGithubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-[#BAE6FD] bg-[#F0F8FF] px-5 py-2.5 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#38BDF8] hover:text-[#2563EB]"
                >
                  <FolderGit2 className="h-4 w-4 text-[#2563EB]" />
                  <span>{activeProject.secondaryGithubLabel}</span>
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
