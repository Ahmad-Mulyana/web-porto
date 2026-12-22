import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Lock } from 'lucide-react';
import portfolioData from '../data/portfolioData.json';
import { formatShortRole, getCategoryBadgeClass } from '../utils/projectHelpers';

const FILTER_TABS = [
  { id: 'all', label: 'Semua' },
  { id: 'client', label: 'Client Work' },
  { id: 'team', label: 'Team Project' },
  { id: 'personal-cert', label: 'Personal & Cert' },
];

function matchesFilter(project, filterId) {
  if (filterId === 'all') return true;
  if (filterId === 'client') return project.category === 'Client Work';
  if (filterId === 'team') return project.category === 'Team Project';
  if (filterId === 'personal-cert') {
    return (
      project.category === 'Personal Project' ||
      project.category === 'Certification'
    );
  }
  return true;
}

export default function ProjectCatalog({ onSelectProject }) {
  const [activeFilter, setActiveFilter] = useState('all');
  const allProjects = portfolioData?.projects || [];

  const counts = useMemo(() => {
    return FILTER_TABS.reduce((acc, tab) => {
      acc[tab.id] = allProjects.filter((p) => matchesFilter(p, tab.id)).length;
      return acc;
    }, {});
  }, [allProjects]);

  const filteredProjects = useMemo(
    () => allProjects.filter((project) => matchesFilter(project, activeFilter)),
    [allProjects, activeFilter]
  );

  const handleCardKeyDown = (event, project) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      onSelectProject?.(project);
    }
  };

  return (
    <section
      id="katalog-proyek"
      className="scroll-mt-20 border-t border-slate-200/80 py-16 sm:py-20 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Header & Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between"
        >
          <div>
            <p className="font-mono text-xs font-medium tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
              // semua-proyek
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-zinc-100">
              Katalog Proyek
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
              Ringkasan seluruh proyek yang pernah dikerjakan — saring berdasarkan tipe keterlibatan untuk meninjau detail studi kasus.
            </p>
          </div>

          {/* Filter Tab Interaktif: sejajar 1 baris di md ke atas */}
          <div
            role="tablist"
            aria-label="Filter kategori proyek"
            className="flex shrink-0 flex-wrap items-center gap-2 md:flex-nowrap"
          >
            {FILTER_TABS.map((tab) => {
              const isActive = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`inline-flex shrink-0 cursor-pointer items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-semibold whitespace-nowrap transition-all sm:text-sm ${
                    isActive
                      ? 'border-indigo-600 bg-indigo-600 text-white shadow-xs dark:border-indigo-500 dark:bg-indigo-500 dark:text-zinc-950'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-indigo-300 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:border-indigo-500/40 dark:hover:text-indigo-400'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`rounded-md px-1.5 py-0.5 font-mono text-[11px] ${
                      isActive
                        ? 'bg-white/20 text-white dark:bg-zinc-950/20 dark:text-zinc-950'
                        : 'bg-slate-100 text-slate-600 dark:bg-zinc-800 dark:text-zinc-400'
                    }`}
                  >
                    {counts[tab.id] ?? 0}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Grid Kartu Compact (tanpa blok preview 16:9) */}
        <motion.div
          layout
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => {
              const shortRole = formatShortRole(project.role);
              const isInProgress = project.status === 'In Progress';
              const hasLiveUrl = Boolean(
                !project.isNda &&
                  typeof project.liveUrl === 'string' &&
                  project.liveUrl.trim().length > 0
              );
              const visibleStack = (project.techStack || []).slice(0, 4);
              const extraStackCount = Math.max(
                0,
                (project.techStack || []).length - visibleStack.length
              );

              return (
                <motion.article
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  role="button"
                  tabIndex={0}
                  onClick={() => onSelectProject?.(project)}
                  onKeyDown={(e) => handleCardKeyDown(e, project)}
                  className="group flex cursor-pointer flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:border-zinc-800 dark:bg-zinc-900/80 dark:hover:border-indigo-500/40 dark:focus-visible:outline-indigo-400"
                >
                  <div>
                    {/* Baris Badge: Kategori, Live, NDA, In Progress */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      <span
                        className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${getCategoryBadgeClass(project.category)}`}
                      >
                        {project.category}
                      </span>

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
                          <span className="relative flex h-1.5 w-1.5">
                            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75" />
                            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-indigo-500" />
                          </span>
                          <span>In Progress</span>
                        </span>
                      )}
                    </div>

                    {/* Judul & Peran */}
                    <h3 className="mt-3.5 text-base font-bold tracking-tight text-slate-900 transition-colors group-hover:text-indigo-600 dark:text-zinc-100 dark:group-hover:text-indigo-400">
                      {project.title}
                    </h3>

                    {shortRole && (
                      <p className="mt-1 font-mono text-xs font-medium text-slate-600 dark:text-zinc-400">
                        {shortRole}
                      </p>
                    )}

                    {/* Ringkasan maks 2 baris */}
                    <p className="mt-2.5 line-clamp-2 text-xs leading-relaxed text-slate-600 sm:text-sm dark:text-zinc-400">
                      {project.summary}
                    </p>
                  </div>

                  {/* Tech Stack & Indikator Detail Studi Kasus */}
                  <div className="mt-4 border-t border-slate-200/80 pt-3.5 dark:border-zinc-800">
                    <div className="flex flex-wrap gap-1.5">
                      {visibleStack.map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                        >
                          {tech}
                        </span>
                      ))}
                      {extraStackCount > 0 && (
                        <span className="rounded-md border border-slate-200 bg-slate-50 px-2 py-0.5 font-mono text-[11px] font-medium text-slate-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
                          +{extraStackCount}
                        </span>
                      )}
                    </div>

                    <div className="mt-3.5">
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          onSelectProject?.(project);
                        }}
                        className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-indigo-600 transition-colors hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
                      >
                        <span>Detail Studi Kasus</span>
                        <ArrowUpRight
                          className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          aria-hidden="true"
                        />
                      </button>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
