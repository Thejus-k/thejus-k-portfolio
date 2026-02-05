import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useMemo, useRef, useState } from 'react';

const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

const levelLabel = (level) => {
  const v = clamp(level ?? 0, 0, 100);
  if (v >= 85) return 'Advanced';
  if (v >= 70) return 'Proficient';
  if (v >= 55) return 'Comfortable';
  return 'Learning';
};

const levelTone = (level) => {
  const v = clamp(level ?? 0, 0, 100);
  if (v >= 85) return 'strong';
  if (v >= 70) return 'good';
  if (v >= 55) return 'mid';
  return 'base';
};

const levelPillClass = (tone) => {
  // Keep it classy: subtle, readable, consistent across light/dark.
  switch (tone) {
    case 'strong':
      return 'bg-emerald-500/15 text-emerald-700 border-emerald-500/25 dark:bg-emerald-400/10 dark:text-emerald-200 dark:border-emerald-400/20';
    case 'good':
      return 'bg-blue-500/15 text-blue-700 border-blue-500/25 dark:bg-blue-400/10 dark:text-blue-200 dark:border-blue-400/20';
    case 'mid':
      return 'bg-amber-500/15 text-amber-800 border-amber-500/25 dark:bg-amber-400/10 dark:text-amber-200 dark:border-amber-400/20';
    default:
      return 'bg-white/60 text-gray-700 border-gray-200 dark:bg-white/5 dark:text-gray-200 dark:border-white/10';
  }
};

const badgeFromName = (name) => {
  const raw = String(name || '').trim();
  if (!raw) return 'SK';

  const special = {
    TypeScript: 'TS',
    JavaScript: 'JS',
    'Tailwind CSS': 'TW',
    Tailwind: 'TW',
    React: 'RE',
    Vite: 'VT',
    Python: 'PY',
    Flask: 'FK',
    Docker: 'DK',
    Jenkins: 'JK',
    Git: 'GT',
    Linux: 'LX',
    Postman: 'PM',
    Wireshark: 'WS',
    'GitHub Actions': 'GH',
    'REST APIs': 'API',
    WebSockets: 'WS',
    'Docker Compose': 'DC',
    'SSL/TLS': 'TLS',
    Apache2: 'AP',
    AWS: 'AWS',
    'Vector DBs': 'VDB',
    RAG: 'RAG',
    MLOps: 'MLO',
    NumPy: 'NP',
    pandas: 'PD',
    'scikit-learn': 'SK',
    TensorFlow: 'TF',
    PyTorch: 'PT',
    LightGBM: 'LGB',
    XGBoost: 'XGB',
    OCR: 'OCR',
    CLI: 'CLI',
    n8n: 'N8N',
    SQL: 'SQL',
    Bash: 'SH',
    Java: 'JV',
    C: 'C',
    'shadcn/ui': 'UI',
    Vercel: 'VC',
    'CI/CD pipelines': 'CI',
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
  return initials || 'SK';
};

const uniqueSkills = (cats) => {
  const seen = new Map();
  for (const c of cats) {
    for (const s of c.skills) {
      const key = s.name.trim().toLowerCase();
      if (!seen.has(key)) seen.set(key, s);
    }
  }
  return Array.from(seen.values());
};

const sorters = {
  relevance: (a, b) => (b.level ?? 0) - (a.level ?? 0),
  name: (a, b) => a.name.localeCompare(b.name),
  level: (a, b) => (b.level ?? 0) - (a.level ?? 0),
};

const Skills = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const [activeCategory, setActiveCategory] = useState(0);
  const [query, setQuery] = useState('');
  const [sortMode, setSortMode] = useState('relevance');

  const skillCategories = useMemo(
    () => [
      {
        title: 'Backend & APIs',
        kicker: 'Services, integrations, reliability',
        color: 'from-emerald-500 to-teal-600',
        bgGradient: 'from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20',
        skills: [
          { name: 'Python', level: 88, detail: 'APIs, automation, ML pipelines' },
          { name: 'Flask', level: 85, detail: 'REST services, auth, middleware patterns' },
          { name: 'REST APIs', level: 86, detail: 'Contracts, pagination, validation, error handling' },
          { name: 'WebSockets', level: 75, detail: 'Realtime updates, event-driven flows' },
          { name: 'CI/CD pipelines', level: 78, detail: 'Build → test → deploy loops' },
        ],
        highlights: ['API design', 'Reliability', 'Automation-first'],
      },
      {
        title: 'DevOps & Cloud',
        kicker: 'Shipping, automation, infrastructure',
        color: 'from-blue-500 to-indigo-600',
        bgGradient: 'from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20',
        skills: [
          { name: 'Docker', level: 85, detail: 'Containerize apps, reproducible environments' },
          { name: 'Docker Compose', level: 78, detail: 'Multi-service dev stacks' },
          { name: 'GitHub Actions', level: 82, detail: 'CI workflows, checks, deployments' },
          { name: 'Jenkins', level: 78, detail: 'Classic pipelines + automation' },
          { name: 'AWS (EC2, S3, IAM, Lambda)', level: 78, detail: 'Compute, storage, IAM basics, functions' },
          { name: 'Apache2', level: 70, detail: 'Reverse proxy + hosting basics' },
          { name: 'SSL/TLS', level: 70, detail: 'HTTPS, certs, secure transport' },
        ],
        highlights: ['Deployments', 'Infra basics', 'Repeatability'],
      },
      {
        title: 'ML & AI',
        kicker: 'Models, data, applied AI systems',
        color: 'from-orange-500 to-amber-600',
        bgGradient: 'from-orange-50 to-amber-50 dark:from-orange-900/20 dark:to-amber-900/20',
        skills: [
          { name: 'PyTorch', level: 78, detail: 'Training loops, experiments, model iteration' },
          { name: 'TensorFlow', level: 75, detail: 'Model building + deployment patterns' },
          { name: 'scikit-learn', level: 80, detail: 'Classical ML + evaluation' },
          { name: 'LightGBM/XGBoost', level: 70, detail: 'Boosted trees for tabular tasks' },
          { name: 'CNNs', level: 72, detail: 'Vision building blocks for classification' },
          { name: 'Transformers', level: 70, detail: 'Modern NLP/vision architectures' },
          { name: 'Transfer Learning', level: 70, detail: 'Reuse strong pretrained backbones' },
          { name: 'pandas', level: 78, detail: 'Data cleaning + pipelines' },
          { name: 'NumPy', level: 80, detail: 'Vector ops + numerics' },
          { name: 'OCR', level: 65, detail: 'Text extraction workflows' },
          { name: 'Vector DBs', level: 72, detail: 'Similarity search + embeddings' },
          { name: 'RAG', level: 72, detail: 'Grounded Q&A with retrieval' },
          { name: 'MLOps', level: 65, detail: 'Packaging, tracking, deployment mindset' },
        ],
        highlights: ['Applied ML', 'RAG systems', 'Evaluation'],
      },
      {
        title: 'Tools & OS',
        kicker: 'Daily drivers & debugging tools',
        color: 'from-pink-500 to-rose-600',
        bgGradient: 'from-pink-50 to-rose-50 dark:from-pink-900/20 dark:to-rose-900/20',
        skills: [
          { name: 'Linux (Ubuntu/Fedora/Arch/NixOS)', level: 85, detail: 'Comfortable across distros' },
          { name: 'Git', level: 85, detail: 'Branching, PRs, clean history' },
          { name: 'Postman', level: 80, detail: 'API testing + collections' },
          { name: 'Wireshark', level: 65, detail: 'Traffic inspection + debugging' },
          { name: 'n8n', level: 75, detail: 'Automation + agentic workflows' },
          { name: 'CLI', level: 80, detail: 'Fast iterations through terminal' },
        ],
        highlights: ['Debugging', 'Automation', 'Velocity'],
      },
      {
        title: 'Frontend',
        kicker: 'UI engineering & product polish',
        color: 'from-violet-500 to-purple-600',
        bgGradient: 'from-violet-50 to-purple-50 dark:from-violet-900/20 dark:to-purple-900/20',
        skills: [
          { name: 'TypeScript', level: 45, detail: 'Typed components, safer refactors, cleaner UI logic' },
          { name: 'React.JS', level: 40, detail: 'Reusable components, hooks, state patterns' },
          { name: 'Next.JS', level: 50, detail: 'Reusable components, hooks, state patterns' },
          { name: 'Tailwind CSS', level: 40, detail: 'Consistent design systems using utilities' },
          { name: 'Vercel', level: 85, detail: 'Preview deploys + easy rollouts' },
        ],
        highlights: ['Fast UI', 'Clean components', 'Modern tooling'],
      },
      {
        title: 'Programming',
        kicker: 'Languages & foundations',
        color: 'from-slate-600 to-zinc-700',
        bgGradient: 'from-slate-50 to-zinc-50 dark:from-slate-900/20 dark:to-zinc-900/20',
        skills: [
          { name: 'Python', level: 88, detail: 'Main language for building' },
          { name: 'Java', level: 72, detail: 'Backend fundamentals + ecosystem' },
          { name: 'C', level: 65, detail: 'Systems basics + compilers work' },
          { name: 'SQL', level: 70, detail: 'Queries, joins, schema thinking' },
          { name: 'Bash', level: 70, detail: 'Automation scripts + tooling glue' },
        ],
        highlights: ['Foundations', 'Systems', 'Automation'],
      },
    ],
    []
  );

  const active = skillCategories[activeCategory];

  const activeSkills = useMemo(() => {
    const q = query.trim().toLowerCase();
    const filtered = active.skills.filter((s) => {
      if (!q) return true;
      const hay = `${s.name} ${s.detail}`.toLowerCase();
      return hay.includes(q);
    });
    return filtered.sort(sorters[sortMode] ?? sorters.relevance);
  }, [active.skills, query, sortMode]);

  const allTech = useMemo(() => uniqueSkills(skillCategories), [skillCategories]);

  const avgLevel = useMemo(() => {
    const arr = active.skills.map((s) => s.level ?? 0);
    if (!arr.length) return 0;
    const sum = arr.reduce((a, b) => a + b, 0);
    return Math.round(sum / arr.length);
  }, [active.skills]);

  const statKpi = useMemo(() => {
    const label = levelLabel(avgLevel);
    return { avg: avgLevel, label };
  }, [avgLevel]);

  const copyAllTech = async () => {
    try {
      const list = allTech.map((s) => s.name).sort((a, b) => a.localeCompare(b)).join(', ');
      await navigator.clipboard.writeText(list);
    } catch {
      // Silent fail (clipboard can be blocked). UX stays clean.
    }
  };

  return (
    <section id="skills" className="section-padding bg-white dark:bg-dark-300 relative overflow-hidden" ref={ref}>
      {/* Ambient background */}
      <div className="absolute -top-24 left-1/3 w-[520px] h-[520px] bg-gradient-to-r from-violet-500/15 to-purple-500/15 rounded-full blur-3xl" />
      <div className="absolute -bottom-24 right-1/4 w-[560px] h-[560px] bg-gradient-to-r from-cyan-500/12 to-blue-500/12 rounded-full blur-3xl" />
      <div className="absolute inset-0 opacity-[0.08] dark:opacity-[0.10] bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.4)_1px,transparent_0)] [background-size:18px_18px]" />

      <div className="container-custom relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur">
            Technical Expertise
            <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-gray-900 text-white dark:bg-white dark:text-gray-900">
              text-first
            </span>
          </div>

          <h2 className="section-title text-gray-900 dark:text-white mt-6">
            Skills & <span className="gradient-text-static">Stack</span>
          </h2>

          <div className="section-divider mt-4 mb-5" />

          <p className="section-subtitle">
            High-signal skills, organized by how they’re used in real projects — not a random buzzword cloud.
          </p>
        </motion.div>

        {/* Tabs (premium segmented control with animated indicator) */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.55, delay: 0.08 }}
          className="max-w-6xl mx-auto mb-10"
        >
          <div className="relative flex flex-wrap justify-center gap-2 p-2 rounded-2xl border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur shadow-sm">
            {skillCategories.map((c, idx) => {
              const selected = idx === activeCategory;
              return (
                <button
                  key={c.title}
                  onClick={() => setActiveCategory(idx)}
                  className={`relative px-4 py-2.5 rounded-xl font-semibold text-sm transition-colors ${
                    selected ? 'text-white' : 'text-gray-700 dark:text-gray-200 hover:text-gray-900 dark:hover:text-white'
                  }`}
                  aria-pressed={selected}
                >
                  {selected && (
                    <motion.div
                      layoutId="skillsTabActive"
                      className={`absolute inset-0 rounded-xl bg-gradient-to-r ${c.color} shadow-lg`}
                      transition={{ type: 'spring', stiffness: 520, damping: 36 }}
                    />
                  )}
                  <span className="relative z-10">{c.title}</span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Active Panel */}
        <motion.div
          key={activeCategory}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="max-w-6xl mx-auto"
        >
          {/* Panel shell */}
          <div className="relative rounded-3xl border border-gray-200 dark:border-white/10 overflow-hidden">
            {/* Accent top line */}
            <div className={`h-1.5 bg-gradient-to-r ${active.color}`} />

            {/* Glass background */}
            <div className={`p-6 md:p-8 bg-gradient-to-br ${active.bgGradient}`}>
              {/* Panel header row */}
              <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-6 mb-8">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-3">
                    <h3 className="text-2xl md:text-3xl font-extrabold text-gray-900 dark:text-white">
                      {active.title}
                    </h3>

                    <span className="px-3 py-1.5 rounded-full text-xs font-bold border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-white/5 text-gray-700 dark:text-gray-200">
                      {active.skills.length} skills
                    </span>

                    <span className={`px-3 py-1.5 rounded-full text-xs font-bold border ${levelPillClass(levelTone(avgLevel))}`}>
                      Avg: {statKpi.label}
                    </span>
                  </div>

                  <p className="text-gray-600 dark:text-gray-300 mt-2 max-w-2xl">{active.kicker}</p>

                  {/* Highlights */}
                  <div className="mt-4 flex flex-wrap gap-2">
                    {active.highlights.map((h) => (
                      <span
                        key={h}
                        className="px-3 py-1.5 rounded-xl text-sm font-semibold border border-white/50 dark:border-white/10 bg-white/70 dark:bg-white/5 text-gray-800 dark:text-gray-100 backdrop-blur"
                      >
                        {h}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Controls */}
                <div className="w-full lg:w-[420px]">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <label className="block">
                      <span className="sr-only">Search skills</span>
                      <input
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search skills (e.g., React, Docker, RAG)…"
                        className="w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-white/10 bg-white/75 dark:bg-dark-100/50 text-gray-900 dark:text-white placeholder:text-gray-400 dark:placeholder:text-gray-500 outline-none focus:ring-2 focus:ring-primary-500/40"
                      />
                    </label>

                    <label className="block">
                      <span className="sr-only">Sort skills</span>
                      <select
                        value={sortMode}
                        onChange={(e) => setSortMode(e.target.value)}
                        className="w-full px-4 py-3 rounded-2xl border border-gray-200 dark:border-white/10 bg-white/75 dark:bg-dark-100/50 text-gray-900 dark:text-white outline-none focus:ring-2 focus:ring-primary-500/40"
                      >
                        <option value="relevance">Sort: strongest first</option>
                        <option value="name">Sort: name (A–Z)</option>
                        <option value="level">Sort: level (high → low)</option>
                      </select>
                    </label>
                  </div>

                  <div className="mt-3 text-sm text-gray-500 dark:text-gray-400">
                    Showing <span className="font-semibold text-gray-800 dark:text-gray-200">{activeSkills.length}</span>{' '}
                    of{' '}
                    <span className="font-semibold text-gray-800 dark:text-gray-200">{active.skills.length}</span>
                  </div>
                </div>
              </div>

              {/* Skills grid */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
                <AnimatePresence mode="popLayout">
                  {activeSkills.map((skill) => {
                    const tone = levelTone(skill.level);
                    const pill = levelPillClass(tone);

                    return (
                      <motion.article
                        key={`${active.title}-${skill.name}`}
                        initial={{ opacity: 0, y: 10, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.98 }}
                        transition={{ duration: 0.22 }}
                        whileHover={{ y: -6 }}
                        className="group relative rounded-2xl border border-white/50 dark:border-white/10 bg-white/60 dark:bg-dark-100/45 backdrop-blur-xl shadow-lg overflow-hidden"
                      >
                        {/* Card shine */}
                        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none">
                          <div className={`absolute -top-24 -right-24 w-64 h-64 rounded-full blur-3xl opacity-25 bg-gradient-to-r ${active.color}`} />
                          <div className="absolute inset-0 bg-[linear-gradient(120deg,transparent,rgba(255,255,255,0.25),transparent)] translate-x-[-120%] group-hover:translate-x-[120%] transition-transform duration-700" />
                        </div>

                        {/* Accent stripe */}
                        <div className={`h-1 bg-gradient-to-r ${active.color}`} />

                        <div className="relative p-5">
                          {/* Top row */}
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex items-start gap-4 min-w-0">
                              {/* Badge */}
                              <div
                                className={`w-12 h-12 rounded-2xl grid place-items-center font-extrabold text-xs text-white bg-gradient-to-br ${active.color} shadow-lg ring-1 ring-white/30 dark:ring-white/10`}
                                aria-hidden="true"
                              >
                                {badgeFromName(skill.name)}
                              </div>

                              <div className="min-w-0">
                                <h4 className="text-lg font-extrabold text-gray-900 dark:text-white leading-tight">
                                  {skill.name}
                                </h4>
                                <p className="mt-2 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">
                                  {skill.detail}
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* Bottom row */}
                          <div className="mt-5 flex items-center justify-between gap-3">
                            <span
                              className={`px-3 py-1.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r ${active.color} shadow-sm`}
                            >
                              {active.title}
                            </span>

                            <span className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${pill}`}>
                              {levelLabel(skill.level)}
                            </span>
                          </div>
                        </div>
                      </motion.article>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Soft Skills */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.25 }}
          className="mt-20"
        >
          <h3 className="text-2xl md:text-3xl font-extrabold text-center text-gray-900 dark:text-white">
            Soft Skills
          </h3>
          <p className="text-center text-gray-600 dark:text-gray-400 mt-3 mb-10 max-w-2xl mx-auto">
            The glue that keeps projects shipping and collaboration painless.
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            {[
              { name: 'Communication', tag: 'Clarity', desc: 'Readable docs, crisp updates, clean handoffs.', color: 'from-blue-500 to-cyan-500' },
              { name: 'Problem Solving', tag: 'Root-cause', desc: 'Isolate variables, verify hypotheses, ship fixes.', color: 'from-violet-500 to-purple-500' },
              { name: 'Teamwork', tag: 'Ownership', desc: 'Review well, unblock fast, build trust.', color: 'from-green-500 to-emerald-500' },
              { name: 'Adaptability', tag: 'Learning', desc: 'Switch stacks calmly, keep momentum.', color: 'from-orange-500 to-amber-500' },
              { name: 'Time Management', tag: 'Delivery', desc: 'Prioritize, cut noise, hit deadlines.', color: 'from-pink-500 to-rose-500' },
              { name: 'Critical Thinking', tag: 'Tradeoffs', desc: 'Decide based on constraints and impact.', color: 'from-indigo-500 to-blue-500' },
            ].map((s, i) => (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, y: 10 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.35, delay: 0.3 + i * 0.08 }}
                whileHover={{ y: -6 }}
                className="relative rounded-2xl p-6 border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-dark-100/45 backdrop-blur shadow-lg overflow-hidden"
              >
                <div className={`absolute -top-14 -right-14 w-48 h-48 rounded-full blur-3xl opacity-20 bg-gradient-to-r ${s.color}`} />

                <div className="relative">
                  <div className="flex items-start justify-between gap-4">
                    <h4 className="text-lg font-extrabold text-gray-900 dark:text-white">{s.name}</h4>
                    <span className={`px-3 py-1.5 rounded-xl text-xs font-bold text-white bg-gradient-to-r ${s.color}`}>
                      {s.tag}
                    </span>
                  </div>
                  <p className="mt-3 text-sm text-gray-600 dark:text-gray-300 leading-relaxed">{s.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* All Technologies */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, delay: 0.35 }}
          className="mt-20"
        >
          <div className="max-w-6xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
              <div>
                <h3 className="text-2xl font-extrabold text-gray-900 dark:text-white">All Technologies</h3>
                <p className="text-gray-600 dark:text-gray-400 mt-2">
                  A compact view of the full stack — clean, readable, and copyable.
                </p>
              </div>

              <button
                onClick={copyAllTech}
                className="px-4 py-2.5 rounded-2xl font-semibold border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-white/5 text-gray-800 dark:text-gray-100 hover:bg-white dark:hover:bg-white/10 transition-colors"
                type="button"
              >
                Copy list
              </button>
            </div>

            <div className="flex flex-wrap gap-3">
              {allTech
                .slice()
                .sort((a, b) => a.name.localeCompare(b.name))
                .map((skill) => (
                  <span
                    key={`all-${skill.name}`}
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-xl border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-dark-100/45 backdrop-blur text-sm font-semibold text-gray-800 dark:text-gray-100"
                  >
                    <span className="w-9 h-9 rounded-xl grid place-items-center text-xs font-extrabold bg-gray-900 text-white dark:bg-white dark:text-gray-900">
                      {badgeFromName(skill.name)}
                    </span>
                    {skill.name}
                  </span>
                ))}
            </div>
          </div>
        </motion.div>

        {/* Quote */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, delay: 0.45 }}
          className="mt-16 text-center"
        >
          <div className="inline-block px-8 py-4 bg-gradient-to-r from-primary-50 to-accent-50 dark:from-primary-900/30 dark:to-accent-900/30 rounded-2xl border border-primary-100 dark:border-primary-700/50">
            <p className="text-gray-700 dark:text-gray-300 italic text-lg">
              "Build it, ship it, automate it, and make it reliable."
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
