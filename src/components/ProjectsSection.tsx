import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  ExternalLink,
  FolderGit2,
  Github,
  Layers,
  Sparkles,
  X,
} from 'lucide-react';
import {
  PROJECT_FILTERS,
  PROJECTS,
  type ProjectFilterCategory,
  type ProjectItem,
} from '../data/portfolioData';

function ProjectThumbnail({
  imageUrl,
  imageAlt,
  title,
  isFeatured = false,
}: {
  imageUrl: string;
  imageAlt: string;
  title: string;
  isFeatured?: boolean;
}) {
  const [failed, setFailed] = useState(false);

  const containerSize = isFeatured
    ? 'aspect-[4/3] w-full md:aspect-auto md:h-full md:min-h-[300px]'
    : 'aspect-[4/3] w-full';

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-900 via-[#0B0F19] to-slate-900 p-6 text-center ${containerSize}`}
      >
        <FolderGit2 className="h-8 w-8 text-cyan-400" aria-hidden="true" />
        <span className="font-mono text-xs text-slate-300">{title}</span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-slate-950 ${containerSize}`}>
      <img
        src={imageUrl}
        alt={imageAlt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-[1.02]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0F19]/65 via-transparent to-transparent"
      />
    </div>
  );
}

function ProjectTagList({ tags }: { tags: string[] }) {
  return (
    <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-xs text-cyan-300">
      {tags.map((tag, idx) => (
        <span key={tag} className="inline-flex items-center gap-2">
          <span>{tag}</span>
          {idx < tags.length - 1 && (
            <span aria-hidden="true" className="text-slate-600">
              ·
            </span>
          )}
        </span>
      ))}
    </div>
  );
}

function LiveDemoButton({
  liveDemoUrl,
  variant = 'card',
}: {
  liveDemoUrl?: string;
  variant?: 'card' | 'modal';
}) {
  if (liveDemoUrl === undefined) {
    return null;
  }

  const sizeClasses =
    variant === 'modal'
      ? 'min-h-[42px] px-4 py-2 text-sm'
      : 'min-h-[40px] px-3.5 py-1.5 text-xs sm:text-sm';

  if (!liveDemoUrl) {
    return (
      <button
        type="button"
        disabled
        aria-disabled="true"
        title="Add your deployed Live Demo URL in src/data/portfolioData.ts"
        className={`inline-flex cursor-not-allowed items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-cyan-500/30 bg-cyan-500/10 font-semibold text-cyan-300/75 ${sizeClasses}`}
      >
        <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
        <span>Live Demo</span>
      </button>
    );
  }

  return (
    <a
      href={liveDemoUrl}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg bg-cyan-500 font-semibold text-slate-950 transition-colors duration-150 hover:bg-cyan-400 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 ${sizeClasses}`}
    >
      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
      <span>Live Demo</span>
      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
    </a>
  );
}

export function ProjectsSection() {
  const [activeFilter, setActiveFilter] = useState<ProjectFilterCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  const filteredProjects =
    activeFilter === 'All'
      ? PROJECTS
      : PROJECTS.filter((project) => project.categories.includes(activeFilter));

  useEffect(() => {
    if (!selectedProject) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setSelectedProject(null);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="border-b border-slate-800/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header & Interactive Filter Controls */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
              Featured Projects
            </h2>
            <p className="mt-3 max-w-xl text-base text-slate-400">
              Selected academic, hackathon, and hardware prototyping builds across web backends, IoT, and analytics.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl border border-slate-800 bg-slate-900/80 p-1"
          >
            {PROJECT_FILTERS.map((filter) => {
              const isActive = activeFilter === filter;
              return (
                <button
                  key={filter}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(filter)}
                  className={`min-h-[38px] whitespace-nowrap shrink-0 rounded-lg px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 sm:text-sm ${
                    isActive
                      ? 'bg-cyan-500 text-slate-950 font-semibold'
                      : 'text-slate-300 hover:bg-slate-800/70 hover:text-slate-100'
                  }`}
                >
                  {filter}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Grid (adapts cleanly for odd counts such as 5 cards via full-width featured layout on md+) */}
        <div className="mt-10 grid gap-6 md:grid-cols-2">
          {filteredProjects.map((project, index) => {
            const isFeaturedLayout =
              index === 0 && filteredProjects.length % 2 === 1;

            return (
              <article
                key={project.id}
                className={`group flex flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-900/50 backdrop-blur-md transition-colors duration-150 hover:border-cyan-500/40 ${
                  isFeaturedLayout ? 'md:col-span-2 md:grid md:grid-cols-2' : ''
                }`}
              >
                <ProjectThumbnail
                  imageUrl={project.imageUrl}
                  imageAlt={project.imageAlt}
                  title={project.title}
                  isFeatured={isFeaturedLayout}
                />

                <div className="flex flex-1 flex-col p-6">
                  {project.featured && (
                    <div className="mb-2.5 flex items-center gap-2 font-mono text-xs font-medium text-emerald-400">
                      <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Featured Project</span>
                    </div>
                  )}

                  {/* Unboxed Metadata Tags with Typographic Separator */}
                  <ProjectTagList tags={project.tags} />

                  <h3 className="mt-2.5 text-xl font-semibold tracking-tight text-slate-50">
                    {project.title}
                  </h3>

                  {project.tagline && (
                    <p className="mt-1 text-sm font-medium text-cyan-300/90">
                      {project.tagline}
                    </p>
                  )}

                  <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-300 sm:text-[15px]">
                    {project.description}
                  </p>

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap shrink-0 text-sm font-medium text-slate-200 transition-colors duration-150 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
                    >
                      <Layers className="h-4 w-4 text-cyan-400" aria-hidden="true" />
                      <span>Project Overview</span>
                    </button>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <LiveDemoButton
                        liveDemoUrl={project.liveDemoUrl}
                        variant="card"
                      />

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[40px] items-center gap-1.5 whitespace-nowrap shrink-0 rounded-lg border border-slate-700/80 bg-slate-950/60 px-3.5 py-1.5 text-xs font-semibold text-slate-100 transition-colors duration-150 hover:border-cyan-500/60 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400 sm:text-sm"
                      >
                        <Github className="h-4 w-4" aria-hidden="true" />
                        <span>GitHub</span>
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </a>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Project Overview Modal */}
      {selectedProject && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B0F19]/80 p-4 backdrop-blur-sm"
          onClick={() => setSelectedProject(null)}
        >
          <div
            className="relative w-full max-w-2xl overflow-hidden rounded-2xl border border-slate-800 bg-[#111827] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedProject(null)}
              aria-label="Close project overview"
              className="absolute right-4 top-4 z-10 inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-700 bg-slate-950/80 text-slate-200 transition-colors duration-150 hover:border-cyan-500/60 hover:text-cyan-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-cyan-400"
            >
              <X className="h-5 w-5" />
            </button>

            <ProjectThumbnail
              imageUrl={selectedProject.imageUrl}
              imageAlt={selectedProject.imageAlt}
              title={selectedProject.title}
            />

            <div className="p-6 sm:p-8">
              <ProjectTagList tags={selectedProject.tags} />

              <h3
                id="project-modal-title"
                className="mt-2 text-2xl font-semibold tracking-tight text-slate-50"
              >
                {selectedProject.title}
              </h3>

              {selectedProject.tagline && (
                <p className="mt-1 text-sm font-medium text-cyan-300/90 sm:text-base">
                  {selectedProject.tagline}
                </p>
              )}

              <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
                {selectedProject.description}
              </p>

              <div className="mt-5 border-t border-slate-800 pt-4">
                <h4 className="font-mono text-xs font-medium text-emerald-400">
                  Architecture &amp; Implementation Notes
                </h4>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {selectedProject.architectureSummary}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setSelectedProject(null)}
                  className="min-h-[42px] rounded-lg border border-slate-700 px-4 py-2 text-sm font-medium text-slate-200 transition-colors duration-150 hover:bg-slate-800"
                >
                  Close
                </button>
                <LiveDemoButton
                  liveDemoUrl={selectedProject.liveDemoUrl}
                  variant="modal"
                />
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-cyan-500 px-4 py-2 text-sm font-semibold text-slate-950 transition-colors duration-150 hover:bg-cyan-400"
                >
                  <Github className="h-4 w-4" aria-hidden="true" />
                  <span>View Repository</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
