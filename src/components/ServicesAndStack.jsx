import { motion } from 'framer-motion';
import {
  Briefcase,
  Layers,
  Globe,
  Monitor,
  Server,
  Database,
  Wrench,
} from 'lucide-react';
import portfolioData from '../data/portfolioData.json';

const SERVICE_ICONS = [Briefcase, Layers, Globe];

const STACK_CATEGORY_META = {
  Frontend: {
    icon: Monitor,
    subtitle: 'Antarmuka web responsif, interaktif, dan aksesibel',
  },
  Backend: {
    icon: Server,
    subtitle: 'Logika bisnis, autentikasi, dan arsitektur REST API',
  },
  Database: {
    icon: Database,
    subtitle: 'Pemodelan relasional & non-relasional yang terstruktur',
  },
  'Tools & DevOps': {
    icon: Wrench,
    subtitle: 'Workflow kolaborasi, otomasi build, dan utilitas produksi',
  },
};

export default function ServicesAndStack() {
  const services = portfolioData?.services || [];
  const techStack = portfolioData?.techStack || {};
  const stackEntries = Object.entries(techStack);

  return (
    <section
      id="layanan"
      className="scroll-mt-20 border-t border-slate-200/80 py-16 sm:py-20 dark:border-zinc-800/80"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Layanan untuk Klien */}
        <div>
          <p className="font-mono text-xs font-medium tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
            // layanan-dan-keahlian
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-zinc-100">
            Layanan untuk Klien
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-slate-600 sm:text-base dark:text-zinc-400">
            Solusi pengembangan web yang disesuaikan dengan kebutuhan operasional bisnis maupun tim produk Anda.
          </p>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {services.map((service, index) => {
              const Icon = SERVICE_ICONS[index % SERVICE_ICONS.length];
              return (
                <motion.div
                  key={service.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.07,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs transition-colors hover:border-indigo-300 dark:border-zinc-800 dark:bg-zinc-900/80 dark:hover:border-indigo-500/40"
                >
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-indigo-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-indigo-400">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold tracking-tight text-slate-900 dark:text-zinc-100">
                    {service.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-zinc-400">
                    {service.description}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Pengelompokan Tech Stack (tanpa progress bar persentase) */}
        <div className="mt-16">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <p className="font-mono text-xs font-medium tracking-wider text-indigo-600 uppercase dark:text-indigo-400">
                // tech-stack
              </p>
              <h3 className="mt-2 text-xl font-bold tracking-tight text-slate-900 sm:text-2xl dark:text-zinc-100">
                Teknologi & Ekosistem
              </h3>
            </div>
            <p className="text-xs text-slate-500 sm:text-sm dark:text-zinc-400">
              Dikelompokkan berdasarkan lapisan arsitektur proyek produksi.
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
            {stackEntries.map(([category, items], index) => {
              const meta = STACK_CATEGORY_META[category] || {
                icon: Wrench,
                subtitle: 'Teknologi pendukung pengembangan',
              };
              const CategoryIcon = meta.icon;

              return (
                <motion.div
                  key={category}
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs dark:border-zinc-800 dark:bg-zinc-900/80"
                >
                  <div className="flex items-start gap-3.5">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 bg-slate-50 text-indigo-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-indigo-400">
                      <CategoryIcon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <h4 className="text-base font-bold text-slate-900 dark:text-zinc-100">
                        {category}
                      </h4>
                      <p className="mt-0.5 text-xs text-slate-500 dark:text-zinc-400">
                        {meta.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {(items || []).map((item) => (
                      <span
                        key={item}
                        className="rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 font-mono text-xs font-medium text-slate-700 transition-colors hover:border-indigo-300 hover:text-indigo-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300 dark:hover:border-indigo-500/40 dark:hover:text-indigo-400"
                      >
                        {item}
                      </span>
                    ))}
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
