import { motion, useInView } from 'framer-motion';
import { useEffect, useMemo, useRef, useState } from 'react';

/**
 * GitHub section (GalexyBrain)
 * - Uses GitHub public API at runtime → no fake numbers / no guessing.
 * - Curated "Featured Repos" list based on your projects.
 * - Zero Tap Academy references.
 */

const GH_USERNAME = 'GalexyBrain';
const GH_PROFILE_URL = `https://github.com/${GH_USERNAME}`;

// Curated repos from your project list (edit anytime)
const PINNED_REPOS = [
  'HR-DocsHelper',
  'LegalAssistant',
  'Notebook',
  'Plant-disease-detection',
  'ScholarShip_Agent',
  'Malicious-URL-DefenceFor-AdvAttacks-FGSM-PGD-',
  'open-gemini-deep-research',
  'getNotes-n8n-Workflow',
];

const clamp = (n, min, max) => Math.min(max, Math.max(min, n));

const formatNumber = (n) => {
  const v = Number(n);
  if (!Number.isFinite(v)) return '—';
  if (v >= 1_000_000) return `${(v / 1_000_000).toFixed(1)}M`;
  if (v >= 1_000) return `${(v / 1_000).toFixed(1)}k`;
  return String(v);
};

const badgeFromName = (name) => {
  const raw = String(name || '').trim();
  if (!raw) return 'GH';

  const special = {
    GitHub: 'GH',
    JavaScript: 'JS',
    TypeScript: 'TS',
    Python: 'PY',
    'Next.js': 'NX',
    React: 'RE',
    Flask: 'FK',
    Docker: 'DK',
    Jenkins: 'JK',
    AWS: 'AWS',
    n8n: 'N8N',
    LangChain: 'LC',
    TensorFlow: 'TF',
    PyTorch: 'PT',
    'scikit-learn': 'SK',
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

  return parts
    .slice(0, 3)
    .map((p) => p[0].toUpperCase())
    .join('');
};

const languageDot = (lang) => {
  const l = String(lang || '').toLowerCase();
  if (l.includes('python')) return 'bg-yellow-400';
  if (l.includes('typescript')) return 'bg-blue-500';
  if (l.includes('javascript')) return 'bg-yellow-300';
  if (l.includes('java')) return 'bg-red-500';
  if (l.includes('c++') || l === 'c') return 'bg-slate-500';
  if (l.includes('html')) return 'bg-orange-500';
  if (l.includes('css')) return 'bg-sky-500';
  if (l.includes('shell')) return 'bg-gray-400';
  return 'bg-gray-300 dark:bg-white/30';
};

const gradientForIndex = (i) => {
  const g = [
    'from-violet-500 via-fuchsia-500 to-pink-600',
    'from-cyan-500 via-sky-500 to-blue-600',
    'from-emerald-500 via-teal-500 to-cyan-600',
    'from-amber-500 via-orange-500 to-rose-600',
    'from-indigo-500 via-violet-500 to-fuchsia-600',
    'from-slate-600 via-gray-700 to-zinc-800',
  ];
  return g[clamp(i, 0, g.length - 1)];
};

const GitHub = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [profile, setProfile] = useState(null);
  const [repos, setRepos] = useState([]);
  const [events, setEvents] = useState([]);

  useEffect(() => {
    const controller = new AbortController();

    const run = async () => {
      setLoading(true);
      setError('');

      try {
        // Profile
        const uRes = await fetch(`https://api.github.com/users/${GH_USERNAME}`, {
          signal: controller.signal,
          headers: { Accept: 'application/vnd.github+json' },
        });
        if (!uRes.ok) throw new Error(`GitHub profile fetch failed (${uRes.status})`);
        const u = await uRes.json();

        // Repos (up to 100 most recently updated)
        const rRes = await fetch(
          `https://api.github.com/users/${GH_USERNAME}/repos?per_page=100&sort=updated`,
          {
            signal: controller.signal,
            headers: { Accept: 'application/vnd.github+json' },
          }
        );
        if (!rRes.ok) throw new Error(`GitHub repos fetch failed (${rRes.status})`);
        const r = await rRes.json();

        // Public events (used for a lightweight “recent commits” signal)
        const eRes = await fetch(`https://api.github.com/users/${GH_USERNAME}/events/public?per_page=100`, {
          signal: controller.signal,
          headers: { Accept: 'application/vnd.github+json' },
        });
        // Events can be rate-limited or blocked; treat as optional
        const e = eRes.ok ? await eRes.json() : [];

        setProfile(u);
        setRepos(Array.isArray(r) ? r : []);
        setEvents(Array.isArray(e) ? e : []);
      } catch (err) {
        if (err?.name !== 'AbortError') {
          setError(err?.message || 'Failed to load GitHub data.');
        }
      } finally {
        setLoading(false);
      }
    };

    run();
    return () => controller.abort();
  }, []);

  const totalStars = useMemo(() => {
    if (!repos?.length) return 0;
    return repos.reduce((sum, repo) => sum + (Number(repo?.stargazers_count) || 0), 0);
  }, [repos]);

  const totalForks = useMemo(() => {
    if (!repos?.length) return 0;
    return repos.reduce((sum, repo) => sum + (Number(repo?.forks_count) || 0), 0);
  }, [repos]);

  const recentCommitsSignal = useMemo(() => {
    // This is NOT "all commits". It’s a signal from the latest public events payload.
    // We keep it honest and label it as "Recent commits (signal)" in UI.
    if (!events?.length) return 0;

    let commits = 0;
    for (const ev of events) {
      if (ev?.type === 'PushEvent') {
        const c = Number(ev?.payload?.size) || 0; // number of commits in that push
        commits += c;
      }
    }
    return commits;
  }, [events]);

  const featuredRepos = useMemo(() => {
    // Prefer curated list if present in fetched repos; else fall back to top starred.
    const map = new Map(repos.map((r) => [String(r?.name || '').toLowerCase(), r]));
    const pinned = PINNED_REPOS.map((n) => map.get(String(n).toLowerCase())).filter(Boolean);

    if (pinned.length >= 4) return pinned.slice(0, 8);

    const topStarred = repos
      .slice()
      .sort((a, b) => (b?.stargazers_count || 0) - (a?.stargazers_count || 0))
      .slice(0, 8);

    // Merge without duplicates
    const seen = new Set();
    const merged = [...pinned, ...topStarred].filter((r) => {
      const k = String(r?.name || '').toLowerCase();
      if (!k || seen.has(k)) return false;
      seen.add(k);
      return true;
    });

    return merged.slice(0, 8);
  }, [repos]);

  const stats = useMemo(() => {
    return [
      {
        label: 'Public Repos',
        value: profile?.public_repos ?? '—',
        tone: 'from-violet-500 to-purple-600',
        badge: 'REPO',
      },
      {
        label: 'Total Stars',
        value: formatNumber(totalStars),
        tone: 'from-amber-500 to-orange-500',
        badge: 'STAR',
      },
      {
        label: 'Total Forks',
        value: formatNumber(totalForks),
        tone: 'from-emerald-500 to-teal-600',
        badge: 'FORK',
      },
      {
        label: 'Recent Commits (signal)',
        value: formatNumber(recentCommitsSignal),
        tone: 'from-pink-500 to-rose-600',
        badge: 'PUSH',
      },
    ];
  }, [profile, totalStars, totalForks, recentCommitsSignal]);

  return (
    <section
      id="github"
      className="section-padding bg-gradient-to-b from-gray-50 to-white dark:from-dark-300 dark:to-dark-400 relative overflow-hidden"
      ref={ref}
    >
      {/* Background decorations */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-violet-200/30 to-cyan-200/20 dark:from-violet-900/20 dark:to-cyan-900/15 rounded-full blur-3xl" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tl from-pink-200/30 to-purple-200/20 dark:from-pink-900/20 dark:to-purple-900/15 rounded-full blur-3xl" />
      <div className="absolute inset-0 opacity-[0.06] dark:opacity-[0.09] bg-[radial-gradient(circle_at_1px_1px,rgba(0,0,0,0.35)_1px,transparent_0)] [background-size:18px_18px]" />

      <div className="container-custom relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.92 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-gray-900 dark:bg-white text-white dark:text-gray-900 rounded-full text-sm font-semibold mb-6 shadow-sm"
          >
            Open Source • GitHub
            <span className="px-2 py-0.5 rounded-full text-xs font-bold bg-white/15 text-white dark:bg-gray-900 dark:text-white">
              @{GH_USERNAME}
            </span>
          </motion.span>

          <h2 className="section-title text-gray-900 dark:text-white">
            GitHub <span className="gradient-text-static">Activity</span>
          </h2>

          <div className="section-divider mt-4 mb-6" />

          <p className="section-subtitle">
            Live stats + featured repos pulled directly from GitHub (so it always stays real).
          </p>
        </motion.div>

        {/* Profile card */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.05 }}
          className="max-w-6xl mx-auto mb-10"
        >
          <div className="rounded-3xl border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-dark-100/55 backdrop-blur shadow-lg overflow-hidden">
            <div className="h-2 bg-gradient-to-r from-violet-500 via-cyan-500 to-pink-500" />
            <div className="p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="flex items-center gap-4 min-w-0">
                {/* Avatar (from GitHub) */}
                <div className="w-14 h-14 rounded-2xl overflow-hidden border border-gray-200 dark:border-white/10 bg-white/60 dark:bg-white/5 shrink-0">
                  {profile?.avatar_url ? (
                    <img
                      src={profile.avatar_url}
                      alt={`${GH_USERNAME} avatar`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                  ) : (
                    <div className="w-full h-full grid place-items-center font-extrabold text-sm text-gray-900 dark:text-white">
                      {badgeFromName(GH_USERNAME)}
                    </div>
                  )}
                </div>

                <div className="min-w-0">
                  <div className="text-xl font-extrabold text-gray-900 dark:text-white truncate">
                    {profile?.name || GH_USERNAME}
                  </div>
                  <div className="text-sm text-gray-600 dark:text-gray-300 truncate">
                    {profile?.bio || 'Builder • automation-first • shipped systems'}
                  </div>

                  <div className="mt-2 flex flex-wrap gap-2 text-xs">
                    {profile?.location && (
                      <span className="px-3 py-1.5 rounded-full border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-white/5 text-gray-700 dark:text-gray-200">
                        {profile.location}
                      </span>
                    )}
                    {typeof profile?.followers === 'number' && (
                      <span className="px-3 py-1.5 rounded-full border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-white/5 text-gray-700 dark:text-gray-200">
                        {formatNumber(profile.followers)} followers
                      </span>
                    )}
                    {typeof profile?.following === 'number' && (
                      <span className="px-3 py-1.5 rounded-full border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-white/5 text-gray-700 dark:text-gray-200">
                        {formatNumber(profile.following)} following
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={GH_PROFILE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-2xl font-semibold bg-gray-900 dark:bg-white text-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100 transition-colors"
                >
                  View GitHub Profile
                </a>

                <a
                  href={`${GH_PROFILE_URL}?tab=repositories`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-6 py-3 rounded-2xl font-semibold border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-white/5 text-gray-900 dark:text-white hover:bg-white dark:hover:bg-white/10 transition-colors"
                >
                  Browse Repos
                </a>
              </div>
            </div>

            {(loading || error) && (
              <div className="px-6 md:px-8 pb-6">
                {loading && (
                  <div className="text-sm text-gray-600 dark:text-gray-300">
                    Loading live GitHub data…
                  </div>
                )}
                {error && (
                  <div className="text-sm text-rose-700 dark:text-rose-300">
                    {error} (Showing cached UI only)
                  </div>
                )}
              </div>
            )}
          </div>
        </motion.div>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 mb-14 max-w-6xl mx-auto">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.95, y: 16 }}
              animate={isInView ? { opacity: 1, scale: 1, y: 0 } : {}}
              transition={{ duration: 0.45, delay: index * 0.08 }}
              whileHover={{ y: -8 }}
              className="group relative"
            >
              <div className={`absolute inset-0 bg-gradient-to-r ${stat.tone} rounded-2xl blur-xl opacity-0 group-hover:opacity-25 transition-all duration-500`} />
              <div className="relative bg-white dark:bg-dark-100 p-6 rounded-2xl shadow-lg border border-gray-100 dark:border-white/10 text-center hover:shadow-2xl transition-all duration-500">
                <div className={`w-14 h-14 mx-auto mb-4 bg-gradient-to-r ${stat.tone} rounded-2xl grid place-items-center text-white shadow-lg font-extrabold text-xs`}>
                  {stat.badge}
                </div>
                <h3 className="text-2xl md:text-3xl font-black gradient-text-static mb-1">
                  {stat.value}
                </h3>
                <p className="text-gray-500 dark:text-gray-400 font-medium text-xs md:text-sm">
                  {stat.label}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Featured repos */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.75, delay: 0.2 }}
          className="max-w-6xl mx-auto"
        >
          <h3 className="text-2xl font-extrabold text-center text-gray-900 dark:text-white mb-8">
            Featured Repositories
          </h3>

          <div className="grid md:grid-cols-2 gap-6">
            {featuredRepos.map((repo, index) => {
              const gradient = `bg-gradient-to-r ${gradientForIndex(index % 6)}`;
              const url = repo?.html_url || `${GH_PROFILE_URL}/${repo?.name}`;
              const lang = repo?.language || '—';
              const updated = repo?.updated_at ? new Date(repo.updated_at).toLocaleDateString() : '';

              return (
                <motion.a
                  key={repo?.id || `${repo?.name}-${index}`}
                  href={url}
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, y: 16 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.45, delay: 0.25 + index * 0.07 }}
                  whileHover={{ y: -6 }}
                  className="group relative"
                >
                  <div className={`absolute inset-0 rounded-2xl blur-xl opacity-0 group-hover:opacity-20 transition-all duration-500 ${gradient}`} />
                  <div className="relative bg-white dark:bg-dark-100 rounded-2xl shadow-lg border border-gray-100 dark:border-white/10 p-6 hover:shadow-2xl transition-all duration-500 overflow-hidden">
                    <div className={`h-1.5 w-full absolute top-0 left-0 ${gradient}`} />

                    <div className="flex items-start justify-between gap-4 mb-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-sm">
                          <span className={`w-3 h-3 rounded-full ${languageDot(lang)}`} />
                          <span className="text-gray-600 dark:text-gray-300 font-semibold">{lang}</span>
                          {updated && (
                            <span className="text-gray-400 dark:text-gray-500">• updated {updated}</span>
                          )}
                        </div>

                        <h4 className="mt-2 font-extrabold text-gray-900 dark:text-white text-lg truncate group-hover:text-primary-600 dark:group-hover:text-primary-400 transition-colors">
                          {repo?.name}
                        </h4>
                      </div>

                      <div className={`shrink-0 w-12 h-12 rounded-2xl grid place-items-center text-xs font-extrabold text-white shadow-md ring-1 ring-white/30 dark:ring-white/10 ${gradient}`}>
                        {badgeFromName(repo?.name)}
                      </div>
                    </div>

                    <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed line-clamp-3">
                      {repo?.description || 'No description provided.'}
                    </p>

                    <div className="mt-4 flex flex-wrap items-center gap-3 text-sm text-gray-500 dark:text-gray-400">
                      <span className="px-3 py-1.5 rounded-xl border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-white/5 font-semibold">
                        ★ {formatNumber(repo?.stargazers_count)}
                      </span>
                      <span className="px-3 py-1.5 rounded-xl border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-white/5 font-semibold">
                        ⑂ {formatNumber(repo?.forks_count)}
                      </span>
                      <span className="px-3 py-1.5 rounded-xl border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-white/5 font-semibold">
                        {repo?.default_branch || 'main'}
                      </span>
                    </div>
                  </div>
                </motion.a>
              );
            })}

            {!loading && !featuredRepos.length && (
              <div className="md:col-span-2 text-center text-gray-600 dark:text-gray-300">
                No repos found. Check your GitHub username configuration.
              </div>
            )}
          </div>

          {/* Honest tiny note */}
          <div className="mt-6 text-center text-xs text-gray-500 dark:text-gray-400">
            Stats are fetched live from GitHub’s public API. “Recent commits” is a lightweight signal derived from the latest public push events.
          </div>
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.35 }}
          className="text-center mt-12"
        >
          <motion.a
            href={GH_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ y: -3 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-3 px-8 py-4 bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-extrabold rounded-2xl shadow-lg hover:bg-gray-800 dark:hover:bg-gray-100 hover:shadow-2xl transition-all duration-300"
          >
            <span className="w-10 h-10 rounded-xl grid place-items-center bg-white/12 dark:bg-gray-900 text-white dark:text-white font-extrabold text-xs">
              GH
            </span>
            View Full GitHub Profile
          </motion.a>
        </motion.div>
      </div>
    </section>
  );
};

export default GitHub;
