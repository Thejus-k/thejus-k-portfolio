import { motion, useInView } from 'framer-motion';
import { useMemo, useRef, useState } from 'react';
import {
  FiMail,
  FiLinkedin,
  FiGithub,
  FiMapPin,
  FiPhone,
  FiCopy,
  FiCheck,
  FiExternalLink,
} from 'react-icons/fi';
import { HiOutlineSparkles } from 'react-icons/hi';

const buildMailto = (to, subject, body) => {
  const s = encodeURIComponent(subject || '');
  const b = encodeURIComponent(body || '');
  return `mailto:${to}?subject=${s}&body=${b}`;
};

const Contact = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  // ✅ Resume-backed details
  const DETAILS = useMemo(
    () => ({
      name: 'Thejus K',
      email: 'thejus.k29@gmail.com',
      github: 'https://github.com/GalexyBrain',
      githubLabel: '@GalexyBrain',
      linkedin: 'https://www.linkedin.com/in/thejus-k-b9a4b125a/',
      linkedinLabel: 'thejus-k-b9a4b125a',
      location: 'Bengaluru, India 🇮🇳',
    }),
    []
  );

  const [copiedKey, setCopiedKey] = useState(null);

  const copyToClipboard = async (text, key) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 1200);
    } catch {
      // clipboard might be blocked; silently ignore
    }
  };

  const contactMethods = useMemo(
    () => [
      {
        key: 'email',
        icon: <FiMail size={22} />,
        title: 'Email',
        value: DETAILS.email,
        link: `mailto:${DETAILS.email}`,
        copy: DETAILS.email,
        color: 'from-red-500 to-orange-500',
      },
      {
        key: 'linkedin',
        icon: <FiLinkedin size={22} />,
        title: 'LinkedIn',
        value: DETAILS.linkedinLabel,
        link: DETAILS.linkedin,
        copy: DETAILS.linkedin,
        color: 'from-blue-500 to-cyan-500',
      },
      {
        key: 'github',
        icon: <FiGithub size={22} />,
        title: 'GitHub',
        value: DETAILS.githubLabel,
        link: DETAILS.github,
        copy: DETAILS.github,
        color: 'from-violet-500 to-purple-600',
      },
    ],
    [DETAILS]
  );

  const quickEmails = useMemo(() => {
    const commonFooter =
      '\n\n—\nSent from your portfolio.\n\n(Optional) Links:\n' +
      `GitHub: ${DETAILS.github}\n` +
      `LinkedIn: ${DETAILS.linkedin}\n`;

    return [
      {
        title: 'Project Collaboration',
        subtitle: 'Build something real',
        subject: 'Collaboration opportunity',
        body:
          `Hi Thejus,\n\nI saw your portfolio and wanted to discuss a project collaboration.\n\n` +
          `Project idea:\nTimeline:\nBudget (if applicable):\n\n` +
          `Best way to reach me:\n` +
          commonFooter,
        gradient: 'from-violet-500 to-cyan-500',
      },
      {
        title: 'Internship / Full-time',
        subtitle: 'Opportunities & roles',
        subject: 'Opportunity — Internship / Full-time',
        body:
          `Hi Thejus,\n\nI’d like to connect regarding an opportunity.\n\n` +
          `Role:\nLocation/Remote:\nStart date:\n\n` +
          `Best way to reach me:\n` +
          commonFooter,
        gradient: 'from-emerald-500 to-teal-600',
      },
      {
        title: 'Quick Question',
        subtitle: 'Short & sweet',
        subject: 'Quick question',
        body:
          `Hi Thejus,\n\nQuick question:\n\n` +
          `[Write your question here]\n\n` +
          `Thanks!\n` +
          commonFooter,
        gradient: 'from-orange-500 to-rose-500',
      },
    ];
  }, [DETAILS]);

  return (
    <section id="contact" className="section-padding bg-white dark:bg-dark-300 relative overflow-hidden" ref={ref}>
      {/* Background decorations */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-gradient-to-br from-violet-200/30 to-cyan-200/20 dark:from-violet-900/20 dark:to-cyan-900/15 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-gradient-to-tl from-pink-200/30 to-purple-200/20 dark:from-pink-900/20 dark:to-purple-900/15 rounded-full blur-3xl"></div>

      <div className="container-custom relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 26 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.92 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-primary-100 to-accent-100 dark:from-primary-900/40 dark:to-accent-900/40 text-primary-600 dark:text-primary-300 rounded-full text-sm font-semibold mb-6 border border-primary-200 dark:border-primary-700/50"
          >
            <HiOutlineSparkles className="text-lg" />
            Get In Touch
          </motion.span>

          <h2 className="section-title text-gray-900 dark:text-white">
            Contact <span className="gradient-text-static">Me</span>
          </h2>

          <div className="section-divider mt-4 mb-6"></div>

          <p className="section-subtitle">
            Fastest route: email or LinkedIn. I reply like a human (with Wi-Fi).
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Left: Contact Methods */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15 }}
          >
            <div className="flex items-center justify-between flex-wrap gap-3 mb-6">
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
                <HiOutlineSparkles className="text-primary-500" />
                Let’s Connect
              </h3>

              <span className="px-4 py-2 rounded-2xl text-sm font-semibold border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-white/5 backdrop-blur text-gray-700 dark:text-gray-200">
                {DETAILS.name}
              </span>
            </div>

            <p className="text-gray-600 dark:text-gray-300 mb-8 leading-relaxed text-lg">
              Choose your weapon: email, phone, LinkedIn, or GitHub. Copy buttons included because we respect your time.
            </p>

            <div className="space-y-4 mb-10">
              {contactMethods.map((method, index) => (
                <motion.div
                  key={method.key}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.25 + index * 0.08 }}
                  className="group"
                >
                  <div className="flex items-stretch gap-3">
                    <motion.a
                      href={method.link}
                      target={method.link.startsWith('http') ? '_blank' : undefined}
                      rel="noopener noreferrer"
                      whileHover={{ x: 8 }}
                      className="flex-1 flex items-center gap-4 p-5 bg-white dark:bg-dark-100 rounded-2xl shadow-lg border border-gray-100 dark:border-white/10 hover:shadow-2xl transition-all duration-300"
                    >
                      <div
                        className={`p-4 bg-gradient-to-r ${method.color} rounded-xl text-white shadow-lg group-hover:scale-110 transition-transform duration-300`}
                      >
                        {method.icon}
                      </div>

                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-gray-800 dark:text-white">{method.title}</p>
                        <p className="text-gray-500 dark:text-gray-400 truncate">{method.value}</p>
                      </div>

                      <span className="text-primary-500 text-xl opacity-0 group-hover:opacity-100 transition-opacity">
                        →
                      </span>
                    </motion.a>

                    <motion.button
                      type="button"
                      onClick={() => copyToClipboard(method.copy, method.key)}
                      whileHover={{ scale: 1.03 }}
                      whileTap={{ scale: 0.98 }}
                      className="shrink-0 px-4 rounded-2xl bg-white dark:bg-dark-100 border border-gray-100 dark:border-white/10 shadow-lg hover:shadow-2xl transition-all duration-300 flex items-center justify-center"
                      aria-label={`Copy ${method.title}`}
                      title={`Copy ${method.title}`}
                    >
                      {copiedKey === method.key ? (
                        <span className="inline-flex items-center gap-2 text-green-600 dark:text-green-400 font-semibold">
                          <FiCheck /> Copied
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-2 text-gray-700 dark:text-gray-200 font-semibold">
                          <FiCopy /> Copy
                        </span>
                      )}
                    </motion.button>
                  </div>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.55 }}
              className="flex items-center gap-3 text-gray-500 dark:text-gray-400"
            >
              <div className="p-2 bg-primary-100 dark:bg-primary-900/30 rounded-lg">
                <FiMapPin className="text-primary-500" size={20} />
              </div>
              <span className="font-medium">{DETAILS.location}</span>
            </motion.div>
          </motion.div>

          {/* Right: Quick Email Panel */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.25 }}
          >
            <div className="relative">
              <div className="absolute inset-0 bg-gradient-to-r from-violet-500 to-cyan-500 rounded-3xl blur-xl opacity-10"></div>

              <div className="relative bg-white/90 dark:bg-dark-100/90 backdrop-blur-xl rounded-3xl p-8 shadow-xl border border-gray-100 dark:border-white/10">
                <div className="flex items-start justify-between gap-4 mb-6">
                  <div>
                    <h3 className="text-2xl font-extrabold text-gray-900 dark:text-white">Quick Email</h3>
                    <p className="text-gray-600 dark:text-gray-300 mt-2">
                      Pick a template → it opens your mail app pre-filled. Zero backend.
                    </p>
                  </div>

                  <a
                    href={DETAILS.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-2xl text-sm font-semibold border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-white/5 text-gray-900 dark:text-white hover:bg-white dark:hover:bg-white/10 transition-colors"
                  >
                    LinkedIn <FiExternalLink />
                  </a>
                </div>

                <div className="grid sm:grid-cols-1 gap-4">
                  {quickEmails.map((q) => (
                    <motion.a
                      key={q.title}
                      href={buildMailto(DETAILS.email, q.subject, q.body)}
                      whileHover={{ y: -4 }}
                      className="group relative overflow-hidden rounded-2xl border border-gray-200 dark:border-white/10 bg-white/70 dark:bg-dark-100/45 p-5 shadow-md hover:shadow-lg transition-all"
                    >
                      <div className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-gradient-to-r ${q.gradient} blur-2xl`}></div>

                      <div className="relative z-10 flex items-start justify-between gap-4">
                        <div>
                          <div className="text-lg font-extrabold text-gray-900 dark:text-white">{q.title}</div>
                          <div className="text-sm text-gray-600 dark:text-gray-300 mt-1">{q.subtitle}</div>
                        </div>
                        <span className="shrink-0 px-3 py-1.5 rounded-xl text-xs font-bold bg-gray-900 text-white dark:bg-white dark:text-gray-900">
                          Open Mail
                        </span>
                      </div>

                      <div className="relative z-10 mt-4 text-xs text-gray-500 dark:text-gray-400">
                        Subject: <span className="font-semibold text-gray-700 dark:text-gray-300">{q.subject}</span>
                      </div>
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
