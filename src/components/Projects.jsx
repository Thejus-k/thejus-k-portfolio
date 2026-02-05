import { AnimatePresence, motion, useInView } from 'framer-motion';
import { useEffect, useMemo, useRef, useState } from 'react';

const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

const badgeFromName = (name) => {
  const raw = String(name || '').trim();
  if (!raw) return 'PRJ';

  const special = {
    TypeScript: 'TS',
    JavaScript: 'JS',
    Python: 'PY',
    React: 'RE',
    'Next.js': 'NX',
    Flask: 'FK',
    Docker: 'DK',
    'Docker Compose': 'DC',
    Jenkins: 'JK',
    AWS: 'AWS',
    'GitHub Actions': 'GH',
    'Google Gemini API': 'GEM',
    LangChain: 'LC',
    TensorFlow: 'TF',
    PyTorch: 'PT',
    'scikit-learn': 'SK',
    OpenCV: 'CV',
    FAISS: 'VS',
    n8n: 'N8N',
    Vite: 'VT',
    Tailwind: 'TW',
    'Tailwind CSS': 'TW',
    SQL: 'SQL',
    Bash: 'SH',
    Java: 'JV',
    C: 'C',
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

  const initials = parts
    .slice(0, 3)
    .map((p) => p[0].toUpperCase())
    .join('');
  return initials || 'PRJ';
};

const sorters = {
  featured: (a, b) => Number(Boolean(b.featured)) - Number(Boolean(a.featured)),
  title: (a, b) => a.title.localeCompare(b.title),
  category: (a, b) => String(a.category || '').localeCompare(String(b.category || '')),
};

const normalize = (v) => String(v || '').trim();

const getCategories = (projects) => {
  const set = new Set();
  projects.forEach((p) => {
    const c = normalize(p.category);
    if (c) set.add(c);
  });
  return Array.from(set).sort((a, b) => a.localeCompare(b));
};

const safeId = (p, idx) => {
  const base = normalize(p.title).toLowerCase().replace(/\s+/g, '-').replace(/[^a-z0-9-]/g, '');
  return base ? `${base}-${idx}` : `project-${idx}`;
};

// lock body scroll while modal open
const useBodyScrollLock = (locked) => {
  useEffect(() => {
    if (!locked) return;

    const prevOverflow = document.body.style.overflow;
    const prevPaddingRight = document.body.style.paddingRight;

    // avoid layout shift when scrollbar disappears
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;
    document.body.style.overflow = 'hidden';
    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.overflow = prevOverflow;
      document.body.style.paddingRight = prevPaddingRight;
    };
  }, [locked]);
};

const Projects = ({ projects = [] }) => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const [openId, setOpenId] = useState(null);
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState('All');
  const [sortMode, setSortMode] = useState('featured');

  const closeBtnRef = useRef(null);

  const isModalOpen = Boolean(openId);
  useBodyScrollLock(isModalOpen);

  // ESC closes modal
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setOpenId(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // focus close button when modal opens
  useEffect(() => {
    if (!isModalOpen) return;
    const t = window.setTimeout(() => closeBtnRef.current?.focus(), 0);
    return () => window.clearTimeout(t);
  }, [isModalOpen]);

  const categories = useMemo(() => ['All', ...getCategories(projects)], [projects]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();

    const base = projects.filter((p) => {
      const matchesCategory = category === 'All' || normalize(p.category) === category;
      if (!q) return matchesCategory;

      const tech = Array.isArray(p.tech) ? p.tech.map((t) => t?.name).join(' ') : '';
      const hay = `${p.title} ${p.description} ${p.longDesc} ${p.category} ${tech}`.toLowerCase();
      return matchesCategory && hay.includes(q);
    });

    const sorter = sorters[sortMode] ?? sorters.featured;
    return base.slice().sort(sorter);
  }, [projects, query, category, sortMode]);

  const featuredCount = useMemo(() => projects.filter((p) => p.featured).length, [projects]);

  const openProject = (id) => setOpenId(id);
  const closeProject = () => setOpenId(null);

  const selected = useMemo(() => {
    if (!openId) return null;
    // openId is a safeId from filtered list, but we need to locate project again.
    // easiest: search in filtered first, else fall back to all projects
    const fromFiltered = filtered.find((p, idx) => safeId(p, idx) === openId);
    if (fromFiltered) return fromFiltered;

    // fallback (stable-ish): try to match by title part
    const slug = openId.split('-').slice(0, -1).join('-');
    const found = projects.find((p) => normalize(p.title).toLowerCase().replace(/\s+/g, '-').includes(slug));
    return found || null;
  }, [openId, filtered, projects]);

  return (
    <section id="projects" className="section-padding bg-white dark:bg-dark-300 relative overflow-hidden" ref={ref}>
      {/* Ambient background */}
      <div className="absolute -top-24 left-1/4 w-[520px] h-[520px] bg-gradient-to-r from-violet-500/12 to-purple-500/12 rounded-full blur-3xl" />
      <div className="absolute -bottom-24 right-1/4 w-[560px] h-[560px] bg-gradient-to-r from-cyan-500/10 to-blue-500/10 rounded-full blur-3xl" />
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
            Portfolio Projects
            <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-gray-900 text-white dark:bg-white dark:text-gray-900">
              {projects.length} total
            </span>
            <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-amber-500/15 text-amber-800 border border-amber-500/25 dark:bg-amber-400/10 dark:text-amber-200 dark:border-amber-400/20">
              {featuredCount} featured
            </span>
          </div>

          <h2 className="section-title text-gray-900 dark:text-white mt-6">
            Selected <span className="gradient-text-static">Work</span>
          </h2>

          <div className="section-divider mt-4 mb-5" />

          <p className="section-subtitle">
            Projects that show how I build: automation-first, reliability-aware, and shipped like it matters.
          </p>
        </motion.div>

        {/* Controls */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="max-w-6xl mx-auto mb-10"
        >
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 p-4 rounded-2xl border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur shadow-sm">
            <label className="block">
              <span className="sr-only">Search projects</span>
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects (e.g., RAG, Docker, n8n, Flask)…"
                className="w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-white/10 bg-white/75 dark:bg-dark-100/50 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 outline-none focus:ring-2 focus:ring-primary-500/40"
              />
            </label>

            <label className="block">
              <span className="sr-only">Filter by category</span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-white/10 bg-white/75 dark:bg-dark-100/50 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500/40"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </label>

            <label className="block">
              <span className="sr-only">Sort projects</span>
              <select
                value={sortMode}
                onChange={(e) => setSortMode(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-white/10 bg-white/75 dark:bg-dark-100/50 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500/40"
              >
                <option value="featured">Sort: featured first</option>
                <option value="title">Sort: title (A–Z)</option>
                <option value="category">Sort: category</option>
              </select>
            </label>
          </div>

          <div className="max-w-6xl mx-auto mt-3 text-sm text-gray-500 dark:text-gray-400">
            Showing <span className="font-semibold text-gray-800 dark:text-gray-200">{filtered.length}</span> of{' '}
            <span className="font-semibold text-gray-800 dark:text-gray-200">{projects.length}</span>
          </div>
        </motion.div>

        {/* Cards grid */}
        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-6">
          {filtered.map((project, idx) => {
            const id = safeId(project, idx);

            return (
              <motion.article
                key={id}
                initial={{ opacity: 0, y: 14 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.35, delay: clamp(idx * 0.05, 0, 0.35) }}
                className="relative"
              >
                <button
                  type="button"
                  onClick={() => openProject(id)}
                  className="w-full text-left group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40 rounded-3xl"
                  aria-label={`Open details for ${project.title}`}
                >
                  <div className="relative rounded-3xl border border-gray-200 dark:border-white/10 overflow-hidden bg-white/70 dark:bg-dark-100/45 backdrop-blur shadow-lg transition-transform duration-300 group-hover:-translate-y-1">
                    {/* Accent stripe */}
                    <div className={`h-1.5 bg-gradient-to-r ${project.gradient || 'from-gray-400 to-gray-600'}`} />

                    {/* Glow */}
                    <div
                      className={`pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full blur-3xl opacity-20 bg-gradient-to-r ${
                        project.gradient || 'from-gray-400 to-gray-600'
                      }`}
                    />

                    <div className="p-6 md:p-7">
                      <div className="flex items-start justify-between gap-4">
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="px-3 py-1.5 rounded-full text-xs font-bold border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-white/5 text-gray-700 dark:text-gray-200">
                              {project.category || 'Project'}
                            </span>

                            {project.featured && (
                              <span className="px-3 py-1.5 rounded-full text-xs font-bold text-amber-800 bg-amber-500/15 border border-amber-500/25 dark:text-amber-200 dark:bg-amber-400/10 dark:border-amber-400/20">
                                Featured
                              </span>
                            )}
                          </div>

                          <h3 className="mt-3 text-xl md:text-2xl font-extrabold text-gray-900 dark:text-white leading-tight">
                            {project.title}
                          </h3>

                          <p className="mt-3 text-sm md:text-base text-gray-600 dark:text-gray-300 leading-relaxed">
                            {project.description}
                          </p>
                        </div>

                        <div className="shrink-0 flex flex-col items-end gap-2">
                          <div
                            className={`w-12 h-12 rounded-2xl grid place-items-center text-xs font-extrabold text-white bg-gradient-to-br ${
                              project.gradient || 'from-gray-400 to-gray-600'
                            } shadow-md ring-1 ring-white/30 dark:ring-white/10`}
                            aria-hidden="true"
                          >
                            {badgeFromName(project.title)}
                          </div>

                          <span className="text-xs font-semibold text-gray-500 dark:text-gray-400">
                            Click for details
                          </span>
                        </div>
                      </div>

                      {Array.isArray(project.tech) && project.tech.length > 0 && (
                        <div className="mt-5 flex flex-wrap gap-2">
                          {project.tech.slice(0, 5).map((t, i) => (
                            <span
                              key={`${id}-tech-${i}`}
                              className="px-3 py-1.5 rounded-xl text-xs font-semibold border border-gray-200 dark:border-white/10 bg-white/75 dark:bg-white/5 text-gray-700 dark:text-gray-200"
                            >
                              {t.name}
                            </span>
                          ))}
                          {project.tech.length > 5 && (
                            <span className="px-3 py-1.5 rounded-xl text-xs font-semibold border border-gray-200 dark:border-white/10 bg-white/75 dark:bg-white/5 text-gray-700 dark:text-gray-200">
                              +{project.tech.length - 5} more
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                </button>
              </motion.article>
            );
          })}
        </div>

        {/* Footer note */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, delay: 0.35 }}
          className="mt-14 text-center"
        >
          <div className="inline-block px-7 py-4 rounded-2xl border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur">
            <p className="text-gray-700 dark:text-gray-300 italic">
              Click a project to open a focused view — background blurs, details pop.
            </p>
          </div>
        </motion.div>
      </div>

      {/* Modal */}
      <AnimatePresence>
        {isModalOpen && selected && (
          <motion.div
            className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            aria-modal="true"
            role="dialog"
            onMouseDown={(e) => {
              // click outside closes (only if clicking the overlay, not modal content)
              if (e.target === e.currentTarget) closeProject();
            }}
          >
            {/* Backdrop (dim + blur) */}
            <motion.div
              className="absolute inset-0 bg-black/40 dark:bg-black/60 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            />

            {/* Modal card */}
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 18, scale: 0.98 }}
              transition={{ duration: 0.25, ease: 'easeOut' }}
              className="relative w-full max-w-3xl"
            >
              <div className="relative rounded-[28px] overflow-hidden border border-white/30 dark:border-white/10 bg-white/75 dark:bg-dark-100/60 backdrop-blur-xl shadow-2xl">
                {/* Top accent */}
                <div className={`h-1.5 bg-gradient-to-r ${selected.gradient || 'from-gray-400 to-gray-600'}`} />

                {/* Decorative glow */}
                <div
                  className={`pointer-events-none absolute -top-28 -right-28 w-96 h-96 rounded-full blur-3xl opacity-25 bg-gradient-to-r ${
                    selected.gradient || 'from-gray-400 to-gray-600'
                  }`}
                />
                <div
                  className={`pointer-events-none absolute -bottom-32 -left-24 w-96 h-96 rounded-full blur-3xl opacity-20 bg-gradient-to-r ${
                    selected.gradient || 'from-gray-400 to-gray-600'
                  }`}
                />

                {/* Content */}
                <div className="relative p-6 sm:p-8">
                  {/* Header row */}
                  <div className="flex items-start justify-between gap-4">
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="px-3 py-1.5 rounded-full text-xs font-bold border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-white/5 text-gray-700 dark:text-gray-200">
                          {selected.category || 'Project'}
                        </span>

                        {selected.featured && (
                          <span className="px-3 py-1.5 rounded-full text-xs font-bold text-amber-800 bg-amber-500/15 border border-amber-500/25 dark:text-amber-200 dark:bg-amber-400/10 dark:border-amber-400/20">
                            Featured
                          </span>
                        )}
                      </div>

                      <h3 className="mt-3 text-2xl sm:text-3xl font-extrabold text-gray-900 dark:text-white leading-tight">
                        {selected.title}
                      </h3>

                      <p className="mt-3 text-gray-700 dark:text-gray-200 leading-relaxed">
                        {selected.longDesc || selected.description}
                      </p>
                    </div>

                    {/* Badge + close */}
                    <div className="shrink-0 flex flex-col items-end gap-3">
                      <div
                        className={`w-14 h-14 rounded-2xl grid place-items-center text-xs font-extrabold text-white bg-gradient-to-br ${
                          selected.gradient || 'from-gray-400 to-gray-600'
                        } shadow-md ring-1 ring-white/30 dark:ring-white/10`}
                        aria-hidden="true"
                      >
                        {badgeFromName(selected.title)}
                      </div>

                      <button
                        ref={closeBtnRef}
                        type="button"
                        onClick={closeProject}
                        className="px-4 py-2 rounded-xl text-sm font-semibold border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-white/5 text-gray-900 dark:text-white hover:bg-white dark:hover:bg-white/10 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500/40"
                      >
                        Close
                      </button>
                    </div>
                  </div>

                  {/* Stack */}
                  {Array.isArray(selected.tech) && selected.tech.length > 0 && (
                    <div className="mt-7">
                      <div className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">
                        Tech Stack
                      </div>

                      <div className="mt-3 flex flex-wrap gap-2">
                        {selected.tech.map((t, i) => (
                          <span
                            key={`modal-tech-${i}`}
                            className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-dark-100/45 backdrop-blur text-sm font-semibold text-gray-800 dark:text-gray-100"
                          >
                            <span className="w-9 h-9 rounded-xl grid place-items-center text-xs font-extrabold bg-gray-900 text-white dark:bg-white dark:text-gray-900">
                              {badgeFromName(t.name)}
                            </span>
                            {t.name}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Actions */}
                  <div className="mt-8 flex flex-col sm:flex-row gap-3">
                    {selected.github && (
                      <a
                        href={selected.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center px-5 py-3 rounded-2xl font-semibold border border-gray-200 dark:border-white/10 bg-gray-900 text-white hover:bg-gray-800 transition-colors"
                      >
                        View Code
                      </a>
                    )}

                    {selected.live && (
                      <a
                        href={selected.live}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={`inline-flex items-center justify-center px-5 py-3 rounded-2xl font-semibold text-white bg-gradient-to-r ${
                          selected.gradient || 'from-gray-400 to-gray-600'
                        } hover:opacity-95 transition-opacity`}
                      >
                        Live Demo
                      </a>
                    )}

                    <button
                      type="button"
                      onClick={closeProject}
                      className="inline-flex items-center justify-center px-5 py-3 rounded-2xl font-semibold border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-white/5 text-gray-900 dark:text-white hover:bg-white dark:hover:bg-white/10 transition-colors"
                    >
                      Done
                    </button>
                  </div>

                  {/* Hint */}
                  <p className="mt-6 text-xs text-gray-500 dark:text-gray-400">
                    Tip: Press <span className="font-semibold text-gray-800 dark:text-gray-200">Esc</span> to close.
                  </p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;
