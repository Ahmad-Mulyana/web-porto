import { useEffect, useState } from 'react';
import { Lock } from 'lucide-react';

function getCategorySurfaceClass(category) {
  switch (category) {
    case 'Client Work':
      return 'from-indigo-50 via-white to-slate-100 dark:from-indigo-950/40 dark:via-zinc-900 dark:to-zinc-950';
    case 'Team Project':
      return 'from-sky-50 via-white to-slate-100 dark:from-sky-950/35 dark:via-zinc-900 dark:to-zinc-950';
    case 'Personal Project':
      return 'from-emerald-50 via-white to-slate-100 dark:from-emerald-950/35 dark:via-zinc-900 dark:to-zinc-950';
    case 'Certification':
      return 'from-amber-50 via-white to-slate-100 dark:from-amber-950/35 dark:via-zinc-900 dark:to-zinc-950';
    default:
      return 'from-slate-100 via-white to-slate-100 dark:from-zinc-900 dark:via-zinc-900 dark:to-zinc-950';
  }
}

export default function ProjectPreview({ project, compact = false, className = '' }) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);

  const imageSrc = project?.image || '';

  useEffect(() => {
    setImgLoaded(false);
    setImgFailed(false);
  }, [imageSrc]);

  const stackPreview = (project?.techStack || []).slice(0, compact ? 3 : 4);
  const addressLabel = project?.isNda
    ? 'nda://private-deployment'
    : `app://${project?.id || 'project'}`;

  return (
    <div
      className={`relative aspect-video w-full overflow-hidden bg-slate-100 dark:bg-zinc-950 ${className}`}
    >
      {/* Fallback Browser Mockup (selalu dirender sebagai dasar, tidak pernah memunculkan broken image icon) */}
      <div
        className={`flex h-full w-full flex-col bg-gradient-to-br ${getCategorySurfaceClass(project?.category)}`}
      >
        {/* Window Chrome Bar */}
        <div className="flex items-center justify-between border-b border-slate-200 bg-white/95 px-3 py-2 backdrop-blur-xs dark:border-zinc-800/80 dark:bg-zinc-900/90">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span className="h-2 w-2 rounded-full bg-rose-400/85 dark:bg-rose-500/60" />
            <span className="h-2 w-2 rounded-full bg-amber-400/85 dark:bg-amber-500/60" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/85 dark:bg-emerald-500/60" />
          </div>

          <div className="mx-2 flex max-w-[68%] items-center gap-1.5 truncate rounded-md border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[10px] font-medium text-slate-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-400">
            {project?.isNda && (
              <Lock className="h-2.5 w-2.5 shrink-0 text-amber-700 dark:text-amber-400" aria-hidden="true" />
            )}
            <span className="truncate">{addressLabel}</span>
          </div>

          <div className="w-6 shrink-0" aria-hidden="true" />
        </div>

        {/* Konten Mockup */}
        <div className="relative flex flex-1 flex-col justify-between overflow-hidden p-4 sm:p-5">
          {/* Pola Grid Subtil */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:16px_16px] opacity-55 dark:bg-[radial-gradient(#27272a_1px,transparent_1px)] dark:opacity-55"
          />

          <div className="relative flex items-center justify-between gap-2">
            <span className="font-mono text-[10px] font-semibold tracking-wider text-indigo-700 uppercase dark:text-indigo-400">
              {project?.category || 'Project'}
            </span>
            {project?.isNda && (
              <span className="inline-flex items-center gap-1 rounded-full border border-amber-300/80 bg-amber-50 px-2 py-0.5 font-mono text-[10px] font-semibold text-amber-800 dark:border-amber-500/30 dark:bg-amber-500/10 dark:text-amber-300">
                <Lock className="h-2.5 w-2.5" aria-hidden="true" />
                Private Preview
              </span>
            )}
          </div>

          <div className="relative my-auto py-1">
            <p
              className={`font-bold tracking-tight text-slate-900 dark:text-zinc-100 ${
                compact
                  ? 'line-clamp-2 text-sm sm:text-base'
                  : 'line-clamp-2 text-base sm:text-lg'
              }`}
            >
              {project?.title}
            </p>
          </div>

          <div className="relative flex flex-wrap gap-1.5">
            {stackPreview.map((tech) => (
              <span
                key={tech}
                className="rounded border border-slate-200/90 bg-white/90 px-2 py-0.5 font-mono text-[10px] font-medium text-slate-700 shadow-2xs dark:border-zinc-800 dark:bg-zinc-900/90 dark:text-zinc-300"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Gambar Asli (otomatis di-unmount saat onError agar tidak ada broken image icon) */}
      {imageSrc && !imgFailed && (
        <img
          src={imageSrc}
          alt={project?.title || 'Preview proyek'}
          loading="lazy"
          onLoad={() => setImgLoaded(true)}
          onError={() => setImgFailed(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
            imgLoaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      )}
    </div>
  );
}
