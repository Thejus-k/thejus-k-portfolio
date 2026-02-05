import { motion } from 'framer-motion';
import { useMemo } from 'react';

const badgeFromName = (name) => {
  const raw = String(name || '').trim();
  if (!raw) return 'NA';

  const special = {
    React: 'RE',
    Tailwind: 'TW',
    'Tailwind CSS': 'TW',
    'Framer Motion': 'FM',
    Framer: 'FM',
    TypeScript: 'TS',
    Vite: 'VT',
    JavaScript: 'JS',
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

const scrollToSection = (href) => {
  const el = document.querySelector(href);
  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
};

const Footer = () => {
  const currentYear = new Date().getFullYear();

  // NOTE: No TAP Academy mention anywhere in this component.
  const quickLinks = useMemo(
    () => [
      { name: 'Home', href: '#home' },
      { name: 'About', href: '#about' },
      { name: 'Skills', href: '#skills' },
      { name: 'Projects', href: '#projects' },
      { name: 'Experience', href: '#experience' },
      { name: 'Contact', href: '#contact' },
    ],
    []
  );

  const socialLinks = useMemo(
    () => [
      {
        label: 'GitHub',
        href: 'https://github.com/GalexyBrain',
        hint: 'Open GitHub profile',
        tone: 'from-slate-700 to-slate-900',
      },
      {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/',
        hint: 'Open LinkedIn profile',
        tone: 'from-sky-600 to-blue-700',
      },
      {
        label: 'Email',
        href: '#contact',
        hint: 'Jump to contact section',
        tone: 'from-rose-500 to-pink-600',
        internal: true,
      },
    ],
    []
  );

  const techStack = useMemo(
    () => [
      { name: 'React', tone: 'from-cyan-500 to-sky-600' },
      { name: 'Tailwind CSS', tone: 'from-sky-500 to-blue-600' },
      { name: 'Framer Motion', tone: 'from-pink-500 to-fuchsia-600' },
    ],
    []
  );

  return (
    <footer className="relative overflow-hidden text-white bg-gradient-hero">
      {/* Top wave */}
      <div className="absolute top-0 left-0 right-0">
        <svg viewBox="0 0 1440 120" fill="none" className="w-full h-20">
          <path
            d="M0,64 C480,150 960,-20 1440,64 L1440,0 L0,0 Z"
            className="fill-white dark:fill-dark-300"
          />
        </svg>
      </div>

      {/* Ambient background */}
      <div className="absolute -top-24 left-1/4 w-[520px] h-[520px] bg-gradient-to-r from-violet-500/20 to-purple-500/18 rounded-full blur-3xl" />
      <div className="absolute -bottom-28 right-1/4 w-[560px] h-[560px] bg-gradient-to-r from-cyan-500/18 to-blue-500/16 rounded-full blur-3xl" />
      <div className="absolute inset-0 opacity-[0.08] bg-[radial-gradient(circle_at_1px_1px,rgba(255,255,255,0.28)_1px,transparent_0)] [background-size:18px_18px]" />

      <div className="container-custom pt-20 pb-8 relative">
        <div className="grid md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 bg-gradient-to-r from-violet-500 to-cyan-500 rounded-2xl grid place-items-center font-extrabold text-lg shadow-lg shadow-violet-500/25 ring-1 ring-white/20">
                GB
              </div>
              <div>
                <h3 className="text-2xl font-extrabold leading-tight">Thejus K</h3>
                <p className="text-white/70 text-sm">Full-Stack • DevOps • AI Automation</p>
              </div>
            </div>

            <p className="text-white/80 mb-6 leading-relaxed">
              I build systems that ship: clean UI, reliable backends, and automation that saves real time.
            </p>

            {/* Social buttons (text + micro-badges, no icons) */}
            <div className="flex flex-wrap gap-3">
              {socialLinks.map((s) => (
                <motion.a
                  key={s.label}
                  href={s.href}
                  target={!s.internal && s.href.startsWith('http') ? '_blank' : undefined}
                  rel={!s.internal ? 'noopener noreferrer' : undefined}
                  onClick={(e) => {
                    if (s.internal) {
                      e.preventDefault();
                      scrollToSection(s.href);
                    }
                  }}
                  whileHover={{ y: -3 }}
                  whileTap={{ scale: 0.98 }}
                  className="group inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm hover:bg-white/14 transition-all"
                  aria-label={s.hint}
                  title={s.hint}
                >
                  <span className={`w-9 h-9 rounded-xl grid place-items-center text-[11px] font-extrabold text-white bg-gradient-to-br ${s.tone} ring-1 ring-white/20`}>
                    {badgeFromName(s.label)}
                  </span>
                  <div className="leading-tight">
                    <div className="text-sm font-bold text-white">{s.label}</div>
                    <div className="text-xs text-white/65 group-hover:text-white/75 transition-colors">
                      {s.hint}
                    </div>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-extrabold mb-6">Quick Links</h4>

            <ul className="grid grid-cols-2 gap-3">
              {quickLinks.map((link) => (
                <motion.li key={link.name} whileHover={{ x: 4 }}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(link.href);
                    }}
                    className="text-white/80 hover:text-cyan-300 transition-colors flex items-center gap-3 group"
                  >
                    <span className="w-2 h-2 rounded-full bg-white/35 group-hover:bg-cyan-300 transition-colors" />
                    <span className="font-semibold">{link.name}</span>
                  </a>
                </motion.li>
              ))}
            </ul>

            {/* Subtle utility: back to top */}
            <motion.button
              type="button"
              onClick={() => scrollToSection('#home')}
              whileHover={{ y: -2 }}
              whileTap={{ scale: 0.98 }}
              className="mt-7 inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm hover:bg-white/14 transition-all"
              aria-label="Back to top"
              title="Back to top"
            >
              <span className="w-9 h-9 rounded-xl grid place-items-center text-[11px] font-extrabold bg-white text-gray-900">
                TOP
              </span>
              <span className="text-sm font-bold">Back to top</span>
            </motion.button>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.16 }}
            viewport={{ once: true }}
          >
            <h4 className="text-lg font-extrabold mb-4">Let’s build something useful</h4>
            <p className="text-white/80 mb-6 leading-relaxed">
              Have a project in mind? I’m open to roles and collaborations—especially where shipping fast
              and reliable matters.
            </p>

            <motion.a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                scrollToSection('#contact');
              }}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.98 }}
              className="inline-flex items-center justify-center px-6 py-3 rounded-2xl font-extrabold bg-gradient-to-r from-cyan-500 to-violet-500 shadow-lg hover:shadow-xl hover:shadow-violet-500/25 transition-all"
            >
              Contact Me
            </motion.a>

            {/* tiny “availability” chip */}
            <div className="mt-6 inline-flex items-center gap-3 px-4 py-2.5 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_0_6px_rgba(52,211,153,0.18)]" />
              <span className="text-sm font-semibold text-white/85">Available for opportunities</span>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.22 }}
          viewport={{ once: true }}
          className="border-t border-white/12 pt-8"
        >
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            {/* Copyright */}
            <p className="text-white/70 text-sm text-center md:text-left">
              © {currentYear} GalexyBrain. Crafted with caffeine and unreasonable curiosity.
            </p>

            {/* Tech Stack (text-only chips) */}
            <div className="flex flex-wrap items-center justify-center gap-2">
              <span className="text-white/65 text-sm font-semibold mr-1">Built with</span>
              {techStack.map((t) => (
                <motion.div
                  key={t.name}
                  whileHover={{ y: -2 }}
                  className="inline-flex items-center gap-3 px-3 py-2 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm"
                  title={t.name}
                >
                  <span className={`w-9 h-9 rounded-xl grid place-items-center text-[11px] font-extrabold text-white bg-gradient-to-br ${t.tone} ring-1 ring-white/20`}>
                    {badgeFromName(t.name)}
                  </span>
                  <span className="text-sm font-bold text-white/85">{t.name}</span>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
