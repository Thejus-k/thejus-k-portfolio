import { motion, useInView } from 'framer-motion';
import { useMemo, useRef } from 'react';

const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

const badgeFromName = (name) => {
  const raw = String(name || '').trim();
  if (!raw) return 'XP';

  const special = {
    'EXCEL Corp': 'EX',
    'Tap Academy': 'TA',
    'Spring Boot': 'SB',
    React: 'RE',
    MySQL: 'SQL',
    Docker: 'DK',
    Jenkins: 'JK',
    AWS: 'AWS',
    'GitHub Actions': 'GH',
    Python: 'PY',
    Bash: 'SH',
    Apache2: 'AP',
    'SSL/TLS': 'TLS',
    'REST APIs': 'API',
    Hibernate: 'HB',
    Java: 'JV',
  };

  if (special[raw]) return special[raw];

  const parts = raw
    .replace(/[()]/g, ' ')
    .replace(/[^a-zA-Z0-9+.#/ ]/g, ' ')
    .split(/\s+/)
    .filter(Boolean);

  if (parts.length === 1) {
    const one = parts[0].toUpperCase();
    return one.length <= 3 ? one : one.slice(0, 3);
  }

  const initials = parts.slice(0, 3).map((p) => p[0].toUpperCase()).join('');
  return initials || 'XP';
};

const Experience = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const experiences = useMemo(
    () => [
      {
        title: 'DevOps Intern',
        company: 'EXCEL Corp',
        location: 'Bengaluru, India',
        period: 'Dec 2024 — Jan 2025',
        type: 'Internship',
        summary:
          'Focused on CI/CD automation, containerization, and secure cloud deployment workflows—shipping changes faster with fewer manual steps.',
        highlights: ['CI/CD', 'Docker', 'AWS EC2'],
        achievements: [
          'Automated deployment workflows using GitHub Actions and Jenkins, reducing release cycle time by 30%',
          'Containerized microservices with Docker to ensure parity across dev and production',
          'Managed AWS EC2 instances and optimized server maintenance using Bash and Python scripting',
          'Configured reverse proxy setups and SSL/TLS certificates to secure cloud applications',
        ],
        technologies: ['GitHub Actions', 'Jenkins', 'Docker', 'AWS (EC2)', 'Bash', 'Python', 'Apache2', 'SSL/TLS'],
        gradient: 'from-emerald-500 to-teal-600',
      },
    ],
    []
  );

  return (
    <section id="experience" className="section-padding bg-white dark:bg-dark-300 relative overflow-hidden" ref={ref}>
      {/* Ambient background (no icons, just vibe) */}
      <div className="absolute -top-28 left-1/4 w-[520px] h-[520px] bg-gradient-to-r from-violet-500/12 to-purple-500/12 rounded-full blur-3xl" />
      <div className="absolute -bottom-28 right-1/4 w-[560px] h-[560px] bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl" />
      <div className="absolute inset-0 opacity-[0.06] dark:opacity-[0.09] bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.4)_1px,transparent_0)] [background-size:18px_18px]" />

      <div className="container-custom relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur">
            Career Journey
            <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-gray-900 text-white dark:bg-white dark:text-gray-900">
              {experiences.length} roles
            </span>
          </div>

          <h2 className="section-title text-gray-900 dark:text-white mt-6">
            Work <span className="gradient-text-static">Experience</span>
          </h2>

          <div className="section-divider mt-4 mb-5" />

          <p className="section-subtitle">
            Roles where I shipped real systems—automation-first, reliability-aware, and security-conscious.
          </p>
        </motion.div>

        {/* Timeline-ish layout */}
        <div className="max-w-5xl mx-auto relative">
          {/* Vertical line */}
          <div className="hidden md:block absolute left-[22px] top-2 bottom-2 w-px bg-gray-200 dark:bg-white/10" />

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.article
                key={`${exp.company}-${exp.period}`}
                initial={{ opacity: 0, y: 18 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: clamp(index * 0.08, 0, 0.35) }}
                className="relative"
              >
                {/* Timeline dot */}
                <div className="hidden md:grid absolute left-0 top-8 w-11 h-11 place-items-center">
                  <div
                    className={`w-11 h-11 rounded-2xl bg-gradient-to-br ${exp.gradient} shadow-lg ring-1 ring-white/35 dark:ring-white/10 grid place-items-center`}
                    aria-hidden="true"
                  >
                    <span className="text-[11px] font-extrabold text-white">{badgeFromName(exp.company)}</span>
                  </div>
                </div>

                {/* Card */}
                <div className="md:pl-16">
                  <div className="relative rounded-3xl p-[1px] overflow-hidden bg-gradient-to-r"
                    style={{
                      backgroundImage:
                        'linear-gradient(90deg, rgba(0,0,0,0.08), rgba(0,0,0,0.02))',
                    }}
                  >
                    <div className="relative bg-white/80 dark:bg-dark-100/50 backdrop-blur rounded-3xl border border-gray-200 dark:border-white/10 shadow-xl overflow-hidden">
                      {/* top accent */}
                      <div className={`h-1.5 bg-gradient-to-r ${exp.gradient}`} />

                      {/* glows */}
                      <div
                        className={`pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl opacity-20 bg-gradient-to-r ${exp.gradient}`}
                      />
                      <div
                        className={`pointer-events-none absolute -bottom-24 -left-24 w-72 h-72 rounded-full blur-3xl opacity-10 bg-gradient-to-r ${exp.gradient}`}
                      />

                      <div className="relative p-7 md:p-9">
                        {/* Top row */}
                        <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6">
                          <div className="min-w-0">
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className={`inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold text-white bg-gradient-to-r ${exp.gradient} shadow-sm`}
                              >
                                {exp.type}
                              </span>

                              <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-white/5 text-gray-700 dark:text-gray-200">
                                {exp.period}
                              </span>

                              <span className="inline-flex items-center px-3 py-1.5 rounded-full text-xs font-bold border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-white/5 text-gray-700 dark:text-gray-200">
                                {exp.location}
                              </span>
                            </div>

                            <h3 className="mt-4 text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white leading-tight">
                              {exp.title}
                            </h3>

                            <p className="mt-2 text-lg font-bold text-gray-800 dark:text-gray-100">
                              {exp.company}
                            </p>

                            <p className="mt-4 text-gray-600 dark:text-gray-300 leading-relaxed">
                              {exp.summary}
                            </p>
                          </div>

                          {/* Highlights */}
                          <div className="flex flex-wrap lg:flex-col gap-2 lg:items-end">
                            {exp.highlights.map((h) => (
                              <span
                                key={h}
                                className="px-4 py-2 rounded-2xl text-sm font-semibold bg-white/70 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-gray-800 dark:text-gray-100"
                              >
                                {h}
                              </span>
                            ))}
                          </div>
                        </div>

                        {/* Achievements */}
                        <div className="mt-8">
                          <div className="text-xs font-extrabold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                            Key achievements
                          </div>

                          <div className="mt-4 grid md:grid-cols-2 gap-4">
                            {exp.achievements.map((a) => (
                              <div
                                key={a}
                                className="relative rounded-2xl p-4 border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-white/5"
                              >
                                <div className="flex items-start gap-3">
                                  <div
                                    className={`mt-1 w-2.5 h-2.5 rounded-full bg-gradient-to-r ${exp.gradient} shadow-sm`}
                                    aria-hidden="true"
                                  />
                                  <p className="text-sm text-gray-700 dark:text-gray-200 leading-relaxed">
                                    {a}
                                  </p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Technologies */}
                        <div className="mt-8">
                          <div className="text-xs font-extrabold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                            Technologies used
                          </div>

                          <div className="mt-4 flex flex-wrap gap-2">
                            {exp.technologies.map((t) => (
                              <span
                                key={t}
                                className="inline-flex items-center gap-3 px-3 py-2 rounded-2xl border border-gray-200 dark:border-white/10 bg-white/75 dark:bg-dark-100/45 backdrop-blur text-sm font-semibold text-gray-800 dark:text-gray-100"
                              >
                                <span className="w-9 h-9 rounded-xl grid place-items-center text-[11px] font-extrabold bg-gray-900 text-white dark:bg-white dark:text-gray-900">
                                  {badgeFromName(t)}
                                </span>
                                {t}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>

        {/* Availability callout */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, delay: 0.35 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur shadow-sm">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse shadow-[0_0_0_6px_rgba(16,185,129,0.12)]" />
            <span className="text-gray-800 dark:text-gray-100 font-semibold">
              Actively seeking full-time opportunities to build and ship reliable systems.
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
