import { motion } from 'framer-motion';
import { Award, MapPin, Briefcase, Users, CheckCircle2, ArrowUpRight, Calendar } from 'lucide-react';
import portfolioData from '../data/portfolioData.json';

export default function AboutAndCerts() {
  const profile = portfolioData?.profile || {};
  const projects = portfolioData?.projects || [];
  const certifications = portfolioData?.certifications || [];

  const clientCount = projects.filter((p) => p.category === 'Client Work').length;
  const teamCount = projects.filter((p) => p.category === 'Team Project').length;

  return (
    <section
      id="tentang"
      className="scroll-mt-20 border-t border-slate-200/80 py-16 sm:py-20 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Kolom Kiri: Tentang Singkat */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 lg:sticky lg:top-24 lg:self-start"
          >
            <p className="font-mono text-xs font-medium tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
              // tentang-saya
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-zinc-100">
              Profil & Pendekatan Kerja
            </h2>

            <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base dark:text-zinc-400">
              <p>
                Saya <strong className="font-semibold text-slate-900 dark:text-zinc-100">{profile.name || 'Ahmad Mulyana'}</strong>, seorang{' '}
                <strong className="font-semibold text-slate-900 dark:text-zinc-100">{profile.role || 'Full-Stack Web Developer & Technical PM'}</strong> yang berbasis di{' '}
                {profile.location || 'Bandung, Indonesia'}.
              </p>
              <p>
                Dalam pekerjaan freelance, saya terbiasa menangani proyek klien secara penuh dari tahap analisis kebutuhan bisnis, perancangan skema database, implementasi backend & frontend, hingga sistem siap dipakai oleh pengguna non-teknis.
              </p>
              <p>
                Di proyek kolaborasi tim, saya berperan sebagai Project Manager & Lead Developer — memastikan pembagian tugas, kontrak REST API antara frontend dan backend, serta konsistensi struktur kode menggunakan ekosistem Laravel, MERN, maupun PERN.
              </p>
            </div>

            {/* Ringkasan Fakta Proyek */}
            <div className="mt-7 grid grid-cols-3 gap-3">
              <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/80">
                <div className="flex items-center gap-1.5 text-indigo-600 dark:text-indigo-400">
                  <Briefcase className="h-4 w-4" aria-hidden="true" />
                  <span className="font-mono text-lg font-bold text-slate-900 dark:text-zinc-100">
                    {clientCount}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">
                  Proyek Klien
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/80">
                <div className="flex items-center gap-1.5 text-indigo-600 dark:text-indigo-400">
                  <Users className="h-4 w-4" aria-hidden="true" />
                  <span className="font-mono text-lg font-bold text-slate-900 dark:text-zinc-100">
                    {teamCount}
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">
                  Proyek Tim
                </p>
              </div>

              <div className="rounded-xl border border-slate-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-900/80">
                <div className="flex items-center gap-1.5 text-indigo-600 dark:text-indigo-400">
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span className="truncate font-mono text-sm font-bold text-slate-900 dark:text-zinc-100">
                    Bandung
                  </span>
                </div>
                <p className="mt-1 text-xs text-slate-500 dark:text-zinc-400">
                  Indonesia
                </p>
              </div>
            </div>
          </motion.div>

          {/* Kolom Kanan: Sertifikasi */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <p className="font-mono text-xs font-medium tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
              // sertifikasi-kompetensi
            </p>
            <h3 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-zinc-100">
              Sertifikasi
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400">
              Validasi kompetensi teknis di bidang pengembangan web, cloud computing, dan jaringan komputer.
            </p>

            <div className="mt-6 space-y-4">
              {certifications.map((cert) => {
                const hasCredentialUrl =
                  typeof cert.credentialUrl === 'string' && cert.credentialUrl.trim().length > 0;

                return (
                  <div
                    key={cert.name}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-colors hover:border-indigo-300 sm:p-6 dark:border-zinc-800 dark:bg-zinc-900/80 dark:hover:border-indigo-500/40"
                  >
                    <div className="flex items-start gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-indigo-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-indigo-400">
                        <Award className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                          <h4 className="text-base font-bold leading-snug text-slate-900 dark:text-zinc-100">
                            {cert.name}
                          </h4>

                          {cert.period && (
                            <span className="inline-flex w-fit shrink-0 items-center gap-1 rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 font-mono text-[11px] font-medium text-slate-600 dark:border-zinc-700/80 dark:bg-zinc-800/80 dark:text-zinc-300">
                              <Calendar className="h-3 w-3 text-slate-400 dark:text-zinc-400" aria-hidden="true" />
                              <span>{cert.period}</span>
                            </span>
                          )}
                        </div>

                        <p className="mt-1 font-mono text-xs font-medium text-indigo-600 dark:text-indigo-400">
                          {cert.issuer}
                        </p>

                        {cert.note && (
                          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                            {cert.note}
                          </p>
                        )}

                        <div className="mt-3.5">
                          {hasCredentialUrl ? (
                            <a
                              href={cert.credentialUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-600 transition-colors hover:text-indigo-700 dark:text-indigo-400 dark:hover:text-indigo-300"
                            >
                              <span>Verifikasi Sertifikat</span>
                              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                            </a>
                          ) : (
                            <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-800 dark:border-emerald-500/30 dark:bg-emerald-500/10 dark:text-emerald-300">
                              <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                              <span>Terverifikasi BNSP</span>
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
