import { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Mail,
  Github,
  Linkedin,
  Code2,
  Layers,
  ShieldCheck,
  MapPin,
  Copy,
  Check,
  Download,
} from 'lucide-react';
import portfolioData from '../data/portfolioData.json';
import { copyTextToClipboard } from '../utils/projectHelpers';

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
  },
};

const HIGHLIGHTS = [
  {
    icon: Code2,
    title: 'End-to-End Client Delivery',
    desc: 'Membangun sistem operasional bisnis dari perancangan basis data hingga siap produksi.',
  },
  {
    icon: Layers,
    title: 'Monolitik Rapi & Decoupled API',
    desc: 'Berpengalaman dengan Laravel/TALL Stack maupun arsitektur terpisah MERN & PERN.',
  },
  {
    icon: ShieldCheck,
    title: 'Technical Leadership',
    desc: 'Memimpin sprint, integrasi REST API, serta standar kualitas kode dalam proyek tim.',
  },
];

const HERO_CORE_STACK = [
  'Laravel',
  'React.js',
  'Next.js',
  'Node.js',
  'Tailwind CSS',
  'PostgreSQL',
  'MySQL',
  'Docker',
];

export default function Hero() {
  const [copied, setCopied] = useState(false);
  const copyTimerRef = useRef(null);

  const profile = portfolioData?.profile || {};
  const availabilityLabel =
    typeof profile.availability === 'string' && profile.availability.trim()
      ? profile.availability
      : 'Tersedia untuk proyek freelance & peluang kolaborasi teknis';

  const name = profile.name || 'Ahmad Mulyana';
  const role = profile.role || 'Full-Stack Web Developer & Technical PM';
  const location = profile.location || 'Bandung, Indonesia';
  const headline =
    profile.headline ||
    'Membangun aplikasi web yang skalabel, rapi, dan siap pakai untuk kebutuhan bisnis.';
  const subheadline =
    profile.subheadline ||
    'Berpengalaman menangani proyek klien secara end-to-end sekaligus memimpin tim pengembangan aplikasi web berarsitektur modern (Laravel, MERN/PERN).';

  const email = profile.email || '';
  const github = profile.github || '';
  const linkedin = profile.linkedin || '';
  const cvUrl = typeof profile.cvUrl === 'string' && profile.cvUrl.trim() ? profile.cvUrl.trim() : null;

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) {
        clearTimeout(copyTimerRef.current);
      }
    };
  }, []);

  const handleCopyEmail = async () => {
    if (!email) return;
    const ok = await copyTextToClipboard(email);
    if (ok) {
      setCopied(true);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => setCopied(false), 2500);
    }
  };

  return (
    <section
      id="beranda"
      className="relative overflow-hidden py-14 sm:py-22 lg:py-26"
    >
      {/* Latar dekoratif subtil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -top-24 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-indigo-600/8 blur-3xl dark:bg-indigo-400/10" />
      </div>

      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Kolom Utama */}
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            className="lg:col-span-7"
          >
            {/* Availability Badge */}
            <motion.div variants={itemVariants}>
              <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-xs sm:text-sm dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300">
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </span>
                <span>{availabilityLabel}</span>
              </span>
            </motion.div>

            {/* Identitas Singkat */}
            <motion.div
              variants={itemVariants}
              className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm font-medium text-slate-600 dark:text-zinc-400"
            >
              <span className="font-semibold text-indigo-600 dark:text-indigo-400">
                {name}
              </span>
              <span aria-hidden="true" className="text-slate-300 dark:text-zinc-700">
                •
              </span>
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="h-3.5 w-3.5 text-slate-400 dark:text-zinc-500" aria-hidden="true" />
                <span>{location}</span>
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              variants={itemVariants}
              className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.12] dark:text-zinc-100"
            >
              {headline}
            </motion.h1>

            {/* Subheadline */}
            <motion.p
              variants={itemVariants}
              className="mt-5 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg dark:text-zinc-400"
            >
              {subheadline}
            </motion.p>

            {/* Tombol CTA */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center"
            >
              <a
                href="#proyek"
                className="group inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:bg-indigo-500 dark:text-zinc-950 dark:hover:bg-indigo-400 dark:focus-visible:outline-indigo-400"
              >
                <span>Lihat Proyek</span>
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href="#kontak"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-900 shadow-xs transition-colors hover:border-indigo-300 hover:text-indigo-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-100 dark:hover:border-indigo-500/40 dark:hover:text-indigo-400 dark:focus-visible:outline-indigo-400"
              >
                <Mail className="h-4 w-4" aria-hidden="true" />
                <span>Hubungi Saya</span>
              </a>

              {cvUrl && (
                <a
                  href={cvUrl}
                  download
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-sm font-semibold text-slate-700 shadow-xs transition-colors hover:border-indigo-300 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:border-indigo-500/40 dark:hover:text-indigo-400"
                >
                  <Download className="h-4 w-4" aria-hidden="true" />
                  <span>Unduh CV</span>
                </a>
              )}
            </motion.div>

            {/* Link Cepat Sosial & Salin Email */}
            <motion.div
              variants={itemVariants}
              className="mt-8 flex flex-wrap items-center gap-2.5 pt-2"
            >
              <span className="text-xs font-medium tracking-wide text-slate-500 uppercase dark:text-zinc-500">
                Tautan Cepat
              </span>
              <span
                aria-hidden="true"
                className="h-4 w-px bg-slate-200 dark:bg-zinc-800"
              />
              <div className="flex flex-wrap items-center gap-2">
                {github && (
                  <a
                    href={github}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-indigo-300 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:border-indigo-500/40 dark:hover:text-indigo-400"
                  >
                    <Github className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>GitHub</span>
                  </a>
                )}

                {linkedin && (
                  <a
                    href={linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-indigo-300 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:border-indigo-500/40 dark:hover:text-indigo-400"
                  >
                    <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>LinkedIn</span>
                  </a>
                )}

                {email && (
                  <>
                    <a
                      href={`mailto:${email}`}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-indigo-300 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:border-indigo-500/40 dark:hover:text-indigo-400"
                    >
                      <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Email</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-indigo-300 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-900/80 dark:text-zinc-300 dark:hover:border-indigo-500/40 dark:hover:text-indigo-400"
                    >
                      {copied ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                          <span className="text-emerald-600 dark:text-emerald-400">
                            Email tersalin
                          </span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Salin Email</span>
                        </>
                      )}
                    </button>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>

          {/* Kolom Kanan: Kartu Ringkasan Engineering & Core Stack */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7 dark:border-zinc-800 dark:bg-zinc-900/80">
              <div className="flex items-center justify-between border-b border-slate-200/80 pb-4 dark:border-zinc-800">
                <div>
                  <p className="font-mono text-xs font-medium text-indigo-600 dark:text-indigo-400">
                    // engineering-focus
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-900 dark:text-zinc-100">
                    {role}
                  </p>
                </div>
                <div className="flex items-center gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-200 dark:bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-slate-200 dark:bg-zinc-700" />
                  <span className="h-2.5 w-2.5 rounded-full bg-indigo-600/70 dark:bg-indigo-400/70" />
                </div>
              </div>

              <ul className="mt-5 space-y-4">
                {HIGHLIGHTS.map(({ icon: Icon, title, desc }) => (
                  <li key={title} className="flex items-start gap-3.5">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-indigo-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-indigo-400">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h2 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">
                        {title}
                      </h2>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-zinc-400">
                        {desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>

              {/* Core Stack Tags (JetBrains Mono, tanpa progress bar persentase) */}
              <div className="mt-6 border-t border-slate-200/80 pt-5 dark:border-zinc-800">
                <p className="font-mono text-[11px] font-medium tracking-wider text-slate-500 uppercase dark:text-zinc-400">
                  Core Tech Stack
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {HERO_CORE_STACK.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-md border border-slate-200 bg-slate-50 px-2.5 py-1 font-mono text-xs font-medium text-slate-700 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
