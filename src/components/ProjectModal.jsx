import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Lock,
  Github,
  ArrowUpRight,
  CheckCircle2,
  UserCheck,
  AlertCircle,
  Lightbulb,
  KeyRound,
  Copy,
  Check,
} from 'lucide-react';
import ProjectPreview from './ProjectPreview';
import { copyTextToClipboard, getCategoryBadgeClass } from '../utils/projectHelpers';

export default function ProjectModal({ project, onClose }) {
  const [copiedField, setCopiedField] = useState(null);
  const copyTimerRef = useRef(null);

  useEffect(() => {
    setCopiedField(null);
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, [project]);

  useEffect(() => {
    if (!project) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose?.();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  const handleCopyDemo = async (key, value) => {
    if (!value) return;
    const ok = await copyTextToClipboard(String(value));
    if (ok) {
      setCopiedField(key);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopiedField(null), 2000);
    }
  };

  const isInProgress = project?.status === 'In Progress';
  const repos = project?.repos || [];
  const hasLiveUrl = Boolean(
    !project?.isNda &&
      typeof project?.liveUrl === 'string' &&
      project.liveUrl.trim().length > 0
  );
  const demoAccount = project?.demoAccount || null;
  const demoEntries =
    demoAccount && typeof demoAccount === 'object'
      ? [
          demoAccount.email && { key: 'email', label: 'Email', value: demoAccount.email },
          demoAccount.username && { key: 'username', label: 'Username', value: demoAccount.username },
          demoAccount.password && { key: 'password', label: 'Password', value: demoAccount.password },
        ].filter(Boolean)
      : [];

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/70 p-4 backdrop-blur-xs sm:p-6"
          onClick={onClose}
        >
          <motion.div
            key="project-modal-panel"
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-2xl dark:border-zinc-800 dark:bg-zinc-900"
          >
            {/* Header Modal Sticky */}
            <div className="flex items-center justify-between border-b border-slate-200/80 bg-white/95 px-5 py-3.5 backdrop-blur-sm sm:px-6 dark:border-zinc-800 dark:bg-zinc-900/95">
              <div className="flex items-center gap-2 font-mono text-xs text-slate-500 dark:text-zinc-400">
                <span className="text-indigo-600 dark:text-indigo-400">//</span>
                <span>studi-kasus</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup detail proyek"
                className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-slate-600 transition-colors hover:border-slate-300 hover:text-slate-900 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400 dark:hover:border-zinc-700 dark:hover:text-zinc-100"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Body Scrollable */}
            <div className="overflow-y-auto p-5 sm:p-7">
              {/* Preview 16:9 */}
              <div className="overflow-hidden rounded-xl border border-slate-200 dark:border-zinc-800">
                <ProjectPreview project={project} />
              </div>

              {/* Meta Badges & Peran */}
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span
                  className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold ${getCategoryBadgeClass(project.category)}`}
                >
                  {project.category}
                </span>

                <span
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                    isInProgress
                      ? 'border-indigo-200 bg-indigo-50 text-indigo-800 dark:border-indigo-500/30 dark:bg-indigo-500/10 dark:text-indigo-300'
                      : 'border-slate-200 bg-slate-100 text-slate-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-300'
                  }`}
                >
                  {isInProgress && (
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-500" />
                    </span>
                  )}
                  <span>{project.status}</span>
                </span>

                {hasLiveUrl && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-300/80 bg-emerald-50 px-2.5 py-0.5 text-xs font-semibold text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/15 dark:text-emerald-300">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                    <span>Live</span>
                  </span>
                )}

                {project.isNda && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/80 bg-amber-50 px-2.5 py-0.5 text-xs font-semibold text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300">
                    <Lock className="h-3 w-3" aria-hidden="true" />
                    <span>NDA / Private</span>
                  </span>
                )}

                {project.role && (
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-0.5 text-xs font-medium text-slate-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
                    <UserCheck className="h-3.5 w-3.5 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                    <span>{project.role}</span>
                  </span>
                )}
              </div>

              {/* Judul & Ringkasan */}
              <h3
                id="project-modal-title"
                className="mt-4 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-zinc-100"
              >
                {project.title}
              </h3>

              <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-zinc-400">
                {project.summary}
              </p>

              {/* Tantangan (Problem) & Solusi */}
              <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 dark:border-zinc-800 dark:bg-zinc-950/70">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-slate-900 uppercase dark:text-zinc-100">
                    <AlertCircle className="h-4 w-4 text-rose-500 dark:text-rose-400" aria-hidden="true" />
                    <span>Tantangan (Problem)</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                    {project.problem}
                  </p>
                </div>

                <div className="rounded-xl border border-slate-200 bg-slate-50/80 p-4 dark:border-zinc-800 dark:bg-zinc-950/70">
                  <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-slate-900 uppercase dark:text-zinc-100">
                    <Lightbulb className="h-4 w-4 text-indigo-600 dark:text-indigo-400" aria-hidden="true" />
                    <span>Solusi</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* Highlight Teknis */}
              {project.highlights?.length > 0 && (
                <div className="mt-6">
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                    Highlight Teknis
                  </h4>
                  <ul className="mt-3 space-y-2.5">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-300"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600 dark:text-indigo-400"
                          aria-hidden="true"
                        />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Tech Stack Pills */}
              {project.techStack?.length > 0 && (
                <div className="mt-6">
                  <h4 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                    Tech Stack
                  </h4>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Area Tautan / NDA / Akun Demo */}
              {(project.isNda || repos.length > 0 || hasLiveUrl || demoAccount) && (
                <div className="mt-7 space-y-4 border-t border-slate-200/80 pt-5 dark:border-zinc-800">
                  {project.isNda && (
                    <div className="flex items-start gap-3 rounded-xl border border-amber-300/80 bg-amber-50 p-3.5 text-sm text-amber-900 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-200">
                      <Lock className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
                      <p>
                        Kode sumber dan tautan langsung bersifat rahasia (NDA klien).
                      </p>
                    </div>
                  )}

                  {demoAccount && (
                    <div className="rounded-xl border border-emerald-200/90 bg-emerald-50/70 p-4 dark:border-emerald-500/25 dark:bg-emerald-500/10">
                      <div className="flex items-center gap-2 text-xs font-semibold tracking-wide text-emerald-900 uppercase dark:text-emerald-300">
                        <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Akun Demo</span>
                      </div>

                      {typeof demoAccount === 'string' ? (
                        <div className="mt-2 flex items-center justify-between gap-2">
                          <p className="font-mono text-xs text-slate-800 dark:text-zinc-200">
                            {demoAccount}
                          </p>
                          <button
                            type="button"
                            onClick={() => handleCopyDemo('demo', demoAccount)}
                            aria-label="Salin info akun demo"
                            className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-emerald-300/80 bg-white px-2.5 py-1 text-[11px] font-medium text-emerald-800 transition-colors hover:bg-emerald-50 dark:border-emerald-500/30 dark:bg-zinc-900 dark:text-emerald-300 dark:hover:bg-zinc-800"
                          >
                            {copiedField === 'demo' ? (
                              <>
                                <Check className="h-3 w-3" aria-hidden="true" />
                                <span>Tersalin</span>
                              </>
                            ) : (
                              <>
                                <Copy className="h-3 w-3" aria-hidden="true" />
                                <span>Salin</span>
                              </>
                            )}
                          </button>
                        </div>
                      ) : (
                        <>
                          {demoEntries.length > 0 && (
                            <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                              {demoEntries.map((entry) => (
                                <div
                                  key={entry.key}
                                  className="flex items-center justify-between gap-2 rounded-lg border border-emerald-200/80 bg-white/90 px-3 py-2 dark:border-emerald-500/20 dark:bg-zinc-950/70"
                                >
                                  <div className="min-w-0">
                                    <p className="text-[10px] font-medium tracking-wide text-slate-500 uppercase dark:text-zinc-400">
                                      {entry.label}
                                    </p>
                                    <p className="truncate font-mono text-xs font-semibold text-slate-900 dark:text-zinc-100">
                                      {entry.value}
                                    </p>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() => handleCopyDemo(entry.key, entry.value)}
                                    aria-label={`Salin ${entry.label}`}
                                    className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-md border border-slate-200 bg-slate-50 px-2 py-1 text-[11px] font-medium text-slate-700 transition-colors hover:border-indigo-300 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300 dark:hover:border-indigo-500/40 dark:hover:text-indigo-400"
                                  >
                                    {copiedField === entry.key ? (
                                      <Check className="h-3 w-3 text-emerald-500" aria-hidden="true" />
                                    ) : (
                                      <Copy className="h-3 w-3" aria-hidden="true" />
                                    )}
                                  </button>
                                </div>
                              ))}
                            </div>
                          )}

                          {demoAccount.note && (
                            <p className="mt-2 text-xs leading-relaxed text-emerald-900/90 dark:text-emerald-200/90">
                              {demoAccount.note}
                            </p>
                          )}
                        </>
                      )}
                    </div>
                  )}

                  {(hasLiveUrl || repos.length > 0) && (
                    <div className="flex flex-wrap gap-3">
                      {hasLiveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-indigo-700 dark:bg-indigo-500 dark:text-zinc-950 dark:hover:bg-indigo-400"
                        >
                          <span>Live Demo</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </a>
                      )}

                      {repos.map((repo) => (
                        <a
                          key={repo.url}
                          href={repo.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-xs transition-colors hover:border-indigo-300 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-200 dark:hover:border-indigo-500/40 dark:hover:text-indigo-400"
                        >
                          <Github className="h-4 w-4" aria-hidden="true" />
                          <span>{repo.label || 'GitHub Repo'}</span>
                        </a>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
