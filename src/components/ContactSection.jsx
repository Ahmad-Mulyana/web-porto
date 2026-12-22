import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Mail,
  Copy,
  Check,
  Github,
  Linkedin,
  Download,
  Clock,
  MapPin,
} from 'lucide-react';
import portfolioData from '../data/portfolioData.json';
import { copyTextToClipboard } from '../utils/projectHelpers';

export default function ContactSection() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  const profile = portfolioData?.profile || {};
  const email = profile.email || '';
  const github = profile.github || '';
  const linkedin = profile.linkedin || '';
  const location = profile.location || 'Bandung, Indonesia';
  const availability =
    typeof profile.availability === 'string' && profile.availability.trim()
      ? profile.availability
      : 'Tersedia untuk proyek freelance & peluang kolaborasi teknis';
  const cvUrl =
    typeof profile.cvUrl === 'string' && profile.cvUrl.trim()
      ? profile.cvUrl.trim()
      : null;

  useEffect(() => {
    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    if (!email) return;
    const ok = await copyTextToClipboard(email);
    if (ok) {
      setCopied(true);
      if (timerRef.current) clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section
      id="kontak"
      className="scroll-mt-20 border-t border-slate-200/80 py-16 sm:py-20 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-xs sm:p-10 lg:p-12 dark:border-zinc-800 dark:bg-zinc-900/80"
        >
          {/* Aksen Latar Subtil */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 -right-20 h-64 w-64 rounded-full bg-indigo-600/8 blur-3xl dark:bg-indigo-400/10"
          />

          <div className="relative grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs font-medium tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
                // mari-berkolaborasi
              </p>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-zinc-100">
                Diskusikan Proyek atau Peluang Kerja Sama
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-zinc-400">
                Tertarik membangun sistem informasi bisnis, aplikasi web custom, atau membutuhkan Full-Stack Developer / Technical PM di tim Anda? Hubungi saya langsung melalui email atau profil profesional di bawah ini.
              </p>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-slate-600 sm:text-sm dark:text-zinc-400">
                <span className="inline-flex items-center gap-2">
                  <span className="relative flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                  </span>
                  <span>{availability}</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="h-4 w-4 text-slate-400 dark:text-zinc-500" aria-hidden="true" />
                  <span>{location}</span>
                </span>
              </div>
            </div>

            {/* Panel Aksi Kontak */}
            <div className="lg:col-span-5">
              <div className="rounded-2xl border border-slate-200 bg-slate-50/90 p-5 sm:p-6 dark:border-zinc-800 dark:bg-zinc-950/80">
                {email && (
                  <div className="mb-4 rounded-xl border border-slate-200 bg-white px-4 py-3 dark:border-zinc-800 dark:bg-zinc-900">
                    <p className="font-mono text-[11px] font-medium tracking-wider text-slate-500 uppercase dark:text-zinc-400">
                      Email Langsung
                    </p>
                    <p className="mt-1 truncate font-mono text-sm font-semibold text-slate-900 dark:text-zinc-100">
                      {email}
                    </p>
                  </div>
                )}

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  {email && (
                    <>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-2xs transition-colors hover:border-indigo-300 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-indigo-500/40 dark:hover:text-indigo-400"
                      >
                        {copied ? (
                          <>
                            <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
                            <span className="text-emerald-600 dark:text-emerald-400">
                              Email Tersalin
                            </span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-4 w-4" aria-hidden="true" />
                            <span>Salin Email</span>
                          </>
                        )}
                      </button>

                      <a
                        href={`mailto:${email}`}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-indigo-700 dark:bg-indigo-500 dark:text-zinc-950 dark:hover:bg-indigo-400"
                      >
                        <Mail className="h-4 w-4" aria-hidden="true" />
                        <span>Kirim Email</span>
                      </a>
                    </>
                  )}

                  {github && (
                    <a
                      href={github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-2xs transition-colors hover:border-indigo-300 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-indigo-500/40 dark:hover:text-indigo-400"
                    >
                      <Github className="h-4 w-4" aria-hidden="true" />
                      <span>GitHub</span>
                    </a>
                  )}

                  {linkedin && (
                    <a
                      href={linkedin}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-2xs transition-colors hover:border-indigo-300 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-indigo-500/40 dark:hover:text-indigo-400"
                    >
                      <Linkedin className="h-4 w-4" aria-hidden="true" />
                      <span>LinkedIn</span>
                    </a>
                  )}
                </div>

                {/* Penanganan CV */}
                <div className="mt-3 border-t border-slate-200/80 pt-3 dark:border-zinc-800">
                  {cvUrl ? (
                    <a
                      href={cvUrl}
                      download
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 shadow-2xs transition-colors hover:border-indigo-300 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-200 dark:hover:border-indigo-500/40 dark:hover:text-indigo-400"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" />
                      <span>Unduh CV</span>
                    </a>
                  ) : (
                    <div
                      aria-disabled="true"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-100/80 px-4 py-2.5 text-xs font-medium text-slate-600 dark:border-zinc-800 dark:bg-zinc-900/50 dark:text-zinc-400"
                    >
                      <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>CV segera tersedia</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Toast Feedback Salin Email */}
      <AnimatePresence>
        {copied && (
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            role="status"
            aria-live="polite"
            className="fixed right-5 bottom-5 z-50 flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-900 shadow-lg dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100"
          >
            <Check className="h-4 w-4 text-emerald-500" aria-hidden="true" />
            <span>Alamat email disalin ke clipboard</span>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
