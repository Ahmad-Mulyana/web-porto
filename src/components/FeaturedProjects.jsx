import { motion } from 'framer-motion';
import { ArrowUpRight, Lock, CheckCircle2 } from 'lucide-react';
import portfolioData from '../data/portfolioData.json';
import ProjectPreview from './ProjectPreview';
import { formatShortRole, getCategoryBadgeClass } from '../utils/projectHelpers';

function ProjectBadges({ project }) {
  const shortRole = formatShortRole(project.role);
  const isInProgress = project.status === 'In Progress';
  const hasLiveUrl = Boolean(
    !project.isNda &&
      typeof project.liveUrl === 'string' &&
      project.liveUrl.trim().length > 0
  );

  return (
    <div className="flex flex-wrap items-center gap-2">
      <span
        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${getCategoryBadgeClass(project.category)}`}
      >
        {project.category}
      </span>

      {shortRole && (
        <span className="inline-flex items-center rounded-full border border-slate-200 bg-slate-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-700 dark:border-zinc-700/80 dark:bg-zinc-800/80 dark:text-zinc-300">
          {shortRole}
        </span>
      )}

      {hasLiveUrl && (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/80 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
          <span>Live</span>
        </span>
      )}

      {project.isNda && (
        <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/80 bg-amber-50 px-2.5 py-0.5 text-[11px] font-semibold text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300">
          <Lock className="h-3 w-3" aria-hidden="true" />
          <span>NDA / Private</span>
        </span>
      )}

      {isInProgress && (
        <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-2.5 py-0.5 text-[11px] font-semibold text-indigo-800 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-500" />
          </span>
          <span>In Progress</span>
        </span>
      )}
    </div>
  );
}

export default function FeaturedProjects({ onSelectProject }) {
  const featuredProjects = (portfolioData?.projects || []).filter(
    (project) => project.featured
  );

  if (featuredProjects.length === 0) return null;

  const handleCardKeyDown = (event, project) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelectProject?.(project);
    }
  };

  return (
    <section
      id="proyek"
      className="scroll-mt-20 border-t border-slate-200/80 py-16 sm:py-20 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <p className="font-mono text-xs font-medium tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
              // proyek-unggulan
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-zinc-100">
              Proyek Unggulan
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-zinc-400">
              Studi kasus terpilih yang mencakup sistem operasional klien, proyek tim lintas peran, hingga eksplorasi arsitektur full-stack modern.
            </p>
          </div>
          <a
            href="#katalog-proyek"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-indigo-600 transition-colors hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
          >
            <span>Lihat semua proyek</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </motion.div>

        {/* Layout Bento / Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {featuredProjects.map((project, index) => {
            const isHeroCard = index === 0;
            const visibleStack = (project.techStack || []).slice(0, isHeroCard ? 6 : 5);
            const extraStackCount = Math.max(
              0,
              (project.techStack || []).length - visibleStack.length
            );

            if (isHeroCard) {
              return (
                <motion.article
                  key={project.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  role="button"
                  tabIndex={0}
                  onClick={() => onSelectProject?.(project)}
                  onKeyDown={(e) => handleCardKeyDown(e, project)}
                  className="group cursor-pointer overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 md:col-span-2 dark:border-zinc-800 dark:bg-zinc-900/80 dark:hover:border-indigo-500/40 dark:focus-visible:outline-indigo-400"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12">
                    {/* Preview 16:9 */}
                    <div className="border-b border-slate-200/80 lg:col-span-7 lg:border-r lg:border-b-0 dark:border-zinc-800">
                      <ProjectPreview
                        project={project}
                        className="h-full transition-transform duration-300 group-hover:scale-[1.01]"
                      />
                    </div>

                    {/* Detail Kartu Utama */}
                    <div className="flex flex-col justify-between p-6 sm:p-7 lg:col-span-5">
                      <div>
                        <ProjectBadges project={project} />

                        <h3 className="mt-4 text-xl font-bold tracking-tight text-slate-900 transition-colors group-hover:text-indigo-600 sm:text-2xl dark:text-zinc-100 dark:group-hover:text-indigo-400">
                          {project.title}
                        </h3>

                        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                          {project.summary}
                        </p>

                        {project.highlights?.length > 0 && (
                          <ul className="mt-4 space-y-2">
                            {project.highlights.slice(0, 3).map((item) => (
                              <li
                                key={item}
                                className="flex items-start gap-2 text-xs leading-relaxed text-slate-600 dark:text-zinc-300"
                              >
                                <CheckCircle2
                                  className="mt-0.5 h-3.5 w-3.5 shrink-0 text-indigo-600 dark:text-indigo-400"
                                  aria-hidden="true"
                                />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        )}
                      </div>

                      <div className="mt-6 border-t border-slate-200/80 pt-5 dark:border-zinc-800">
                        <div className="flex flex-wrap gap-1.5">
                          {visibleStack.map((tech) => (
                            <span
                              key={tech}
                              className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                            >
                              {tech}
                            </span>
                          ))}
                          {extraStackCount > 0 && (
                            <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 font-mono text-[11px] font-medium text-slate-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
                              +{extraStackCount}
                            </span>
                          )}
                        </div>

                        <div className="mt-5">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              onSelectProject?.(project);
                            }}
                            className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-indigo-600 transition-colors hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
                          >
                            <span>Detail Studi Kasus</span>
                            <ArrowUpRight
                              className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                              aria-hidden="true"
                            />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </motion.article>
              );
            }

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.45,
                  delay: Math.min(index * 0.06, 0.24),
                  ease: [0.22, 1, 0.36, 1],
                }}
                role="button"
                tabIndex={0}
                onClick={() => onSelectProject?.(project)}
                onKeyDown={(e) => handleCardKeyDown(e, project)}
                className="group flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:border-zinc-800 dark:bg-zinc-900/80 dark:hover:border-indigo-500/40 dark:focus-visible:outline-indigo-400"
              >
                <div className="border-b border-slate-200/80 dark:border-zinc-800">
                  <ProjectPreview
                    project={project}
                    className="transition-transform duration-300 group-hover:scale-[1.01]"
                  />
                </div>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <ProjectBadges project={project} />

                    <h3 className="mt-3.5 text-lg font-bold tracking-tight text-slate-900 transition-colors group-hover:text-indigo-600 sm:text-xl dark:text-zinc-100 dark:group-hover:text-indigo-400">
                      {project.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                      {project.summary}
                    </p>
                  </div>

                  <div className="mt-5 border-t border-slate-200/80 pt-4 dark:border-zinc-800">
                    <div className="flex flex-wrap gap-1.5">
                      {visibleStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-[11px] font-medium text-slate-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                      {extraStackCount > 0 && (
                        <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-1 font-mono text-[11px] font-medium text-slate-500 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
                          +{extraStackCount}
                        </span>
                      )}
                    </div>

                    <div className="mt-4">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectProject?.(project);
                        }}
                        className="inline-flex cursor-pointer items-center gap-1.5 text-sm font-semibold text-indigo-600 transition-colors hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
                      >
                        <span>Detail Studi Kasus</span>
                        <ArrowUpRight
                          className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
