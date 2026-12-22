import { Github, Linkedin, Mail } from 'lucide-react';
import portfolioData from '../data/portfolioData.json';

export default function Footer() {
  const year = new Date().getFullYear();
  const profile = portfolioData?.profile || {};
  const name = profile.name || 'Ahmad Mulyana';
  const location = profile.location || 'Bandung, Indonesia';

  return (
    <footer className="border-t border-slate-200/80 bg-white/70 py-8 dark:border-zinc-800/80 dark:bg-zinc-950/70">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-sm text-slate-500 sm:flex-row sm:px-6 lg:px-8 dark:text-zinc-400">
        <div className="text-center sm:text-left">
          <p className="font-medium text-slate-700 dark:text-zinc-300">
            &copy; {year} {name}.{' '}
            <span className="font-normal text-slate-500 dark:text-zinc-400">
              {location}
            </span>
          </p>
        </div>

        <div className="flex items-center gap-3">
          {profile.github && (
            <a
              href={profile.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="rounded-lg border border-slate-200 bg-white p-2 text-slate-600 transition-colors hover:border-indigo-300 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-indigo-500/40 dark:hover:text-indigo-400"
            >
              <Github className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
          {profile.linkedin && (
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="rounded-lg border border-slate-200 bg-white p-2 text-slate-600 transition-colors hover:border-indigo-300 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-indigo-500/40 dark:hover:text-indigo-400"
            >
              <Linkedin className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
          {profile.email && (
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="rounded-lg border border-slate-200 bg-white p-2 text-slate-600 transition-colors hover:border-indigo-300 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-400 dark:hover:border-indigo-500/40 dark:hover:text-indigo-400"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </footer>
  );
}
