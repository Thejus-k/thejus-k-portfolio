import { ThemeProvider } from './context/ThemeContext';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import GitHub from './components/GitHub';
import Contact from './components/Contact';
import Footer from './components/Footer';

  const projects = [
    {
      title: 'Auto-Generated LinkedIn Posts (n8n Workflow)',
      description:
        'An automation workflow that generates daily LinkedIn posts for a programming-language challenge using Google Gemini, with web-search enrichment and de-duplication.',
      longDesc:
        'Built as an n8n workflow that uses Google Gemini for generation, Tavily for context enrichment, and Google Sheets to track post history to avoid duplicates—then pushes the final post to Telegram.',
      tech: [
        { name: 'n8n', color: 'text-pink-500' },
        { name: 'Google Gemini API', color: 'text-blue-500' },
        { name: 'Tavily', color: 'text-emerald-400' },
        { name: 'Google Sheets', color: 'text-green-500' },
        { name: 'Telegram', color: 'text-sky-400' },
        { name: 'Agentic AI', color: 'text-gray-400' },
      ],
      github: 'https://github.com/GalexyBrain/Auto-Generate-LinkedIn-Post',
      live: null,
      gradient: 'from-sky-500 via-indigo-500 to-fuchsia-600',
      category: 'AI Automation',
      featured: false,
    },

    {
      title: 'Compiler Design Project (Lex + Yacc)',
      description:
        'A compiler-design implementation focused on building core front-end components like lexical analysis and parsing.',
      longDesc:
        'Developed primarily in C, using Lex for tokenization (lexical analysis) and Yacc for grammar parsing to construct a classic compiler front-end pipeline.',
      tech: [
        { name: 'C', color: 'text-blue-400' },
        { name: 'Lex', color: 'text-gray-400' },
        { name: 'Yacc', color: 'text-gray-400' },
      ],
      github: 'https://github.com/GalexyBrain/CD-Project',
      live: null,
      gradient: 'from-slate-500 via-gray-600 to-zinc-700',
      category: 'Systems + Compilers',
      featured: false,
    },

    {
      title: 'Storytelling Chatbot',
      description:
        'A Python chatbot that generates stories through a chat-style interface, with optional GUI support and Gemini-powered generation.',
      longDesc:
        'Implements core chatbot logic in Python and integrates the Google Gemini API for generative storytelling. Supports Flask for potential web serving and uses NumPy + Requests for data handling and API calls.',
      tech: [
        { name: 'Python', color: 'text-yellow-400' },
        { name: 'Google Gemini API', color: 'text-blue-500' },
        { name: 'Flask', color: 'text-gray-500 dark:text-gray-200' },
        { name: 'NumPy', color: 'text-blue-400' },
        { name: 'TKInter', color: 'text-gray-400' },
        { name: 'PYGames', color: 'text-gray-400' },
      ],
      github: 'https://github.com/GalexyBrain/Chatbot-For-StoryTelling',
      live: null,
      gradient: 'from-amber-500 via-rose-500 to-purple-600',
      category: 'AI + Python',
      featured: false,
    },

    {
      title: 'Blood Group Detection from Fingerprints (CNN Prototype)',
      description:
        'A CNN prototype that predicts blood group from fingerprint images, with a simple web demo.',
      longDesc:
        'Trains a TensorFlow/Keras CNN with OpenCV preprocessing and scikit-learn evaluation utilities. Includes a Flask backend and an HTML frontend for a browser-based demonstration.',
      tech: [
        { name: 'Python', color: 'text-yellow-400' },
        { name: 'TensorFlow', color: 'text-orange-500' },
        { name: 'OpenCV', color: 'text-green-500' },
        { name: 'scikit-learn', color: 'text-orange-400' },
        { name: 'Flask', color: 'text-gray-500 dark:text-gray-200' },
        { name: 'HTML', color: 'text-orange-500' },
        { name: 'Computer Vision', color: 'text-gray-400' },
      ],
      github: 'https://github.com/GalexyBrain/CNN-For-Blood-Group-Detection-using-fingerprint',
      live: null,
      gradient: 'from-emerald-500 via-teal-500 to-sky-600',
      category: 'Computer Vision',
      featured: false,
    },

    {
      title: 'ICMP Flood Anomaly Detector',
      description:
        'A lightweight, real-time analytics script that detects potential ping-flood (ICMP flood) attacks from capture data.',
      longDesc:
        'Streams through network capture traffic, filters ICMP packets, and tracks per-source packet rates. Raises alerts when a source IP exceeds a configurable threshold—implemented with Python and PyShark.',
      tech: [
        { name: 'Python', color: 'text-yellow-400' },
        { name: 'PyShark', color: 'text-sky-400' },
        { name: 'Network Security', color: 'text-red-400' },
        { name: 'WireShark', color: 'text-gray-400' },
      ],
      github: 'https://github.com/GalexyBrain/DetectFloodingUsingAnamoly',
      live: null,
      gradient: 'from-red-500 via-orange-500 to-amber-600',
      category: 'Cybersecurity',
      featured: false,
    },
    {
      title: 'Notes Generator (n8n Multi-Agent Workflow)',
      description:
        'An n8n workflow that turns a single chat topic into a structured scope map and a consolidated notes document.',
      longDesc:
        "Implements a two-agent pipeline: a scope-defining agent builds a strict JSON scope using LangChain + Wikipedia + Gemini, then a notes agent expands each subtopic and appends it into a single Google Docs file with page breaks.",
      tech: [
        { name: 'n8n', color: 'text-pink-500' },
        { name: 'Google Gemini API', color: 'text-blue-500' },
        { name: 'LangChain', color: 'text-violet-400' },
        { name: 'Wikipedia', color: 'text-gray-400' },
        { name: 'Google Docs', color: 'text-blue-500' },
        { name: 'Agentic AI', color: 'text-gray-400' },
      ],
      github: 'https://github.com/GalexyBrain/getNotes-n8n-Workflow',
      live: null,
      gradient: 'from-blue-500 via-sky-500 to-fuchsia-600',
      category: 'AI Automation',
      featured: false,
    },

    {
      title: 'Hackathon Automation Toolkit',
      description:
        'A set of automation scripts to streamline hackathon operations like ticket generation and participant data handling.',
      longDesc:
        'Provides Python scripts for generating e-tickets, producing contact CSVs, and managing participant/volunteer data. Includes preprocessing utilities for normalization and a shell script to run the workflow end-to-end.',
      tech: [
        { name: 'Python', color: 'text-yellow-400' },
        { name: 'Shell', color: 'text-gray-400' },
        { name: 'Automation', color: 'text-emerald-400' },
      ],
      github: 'https://github.com/GalexyBrain/Hackeathon-Automation',
      live: null,
      gradient: 'from-emerald-500 via-teal-500 to-cyan-600',
      category: 'Automation',
      featured: false,
    },

    {
      title: 'HR Docs Helper (AI Knowledge Bases)',
      description:
        'A full-stack AI document Q&A platform for building multiple knowledge bases from user-uploaded files.',
      longDesc:
        'Users upload PDF/DOCX/TXT files to create knowledge bases and run conversational Q&A. Next.js + React + Tailwind on the frontend, Flask on the backend, and LangChain + Gemini for grounded answers with citations and semantic search. Containerized using Docker and Docker Compose.',
      tech: [
        { name: 'Next.js', color: 'text-gray-500 dark:text-gray-200' },
        { name: 'React', color: 'text-cyan-400' },
        { name: 'Tailwind CSS', color: 'text-sky-400' },
        { name: 'Python', color: 'text-yellow-400' },
        { name: 'Flask', color: 'text-gray-500 dark:text-gray-200' },
        { name: 'Docker', color: 'text-blue-500' },
        { name: 'LangChain', color: 'text-violet-400' },
        { name: 'Google Gemini API', color: 'text-blue-500' },
      ],
      github: 'https://github.com/GalexyBrain/HR-DocsHelper',
      live: null,
      gradient: 'from-indigo-500 via-violet-500 to-fuchsia-600',
      category: 'Full-Stack + AI',
      featured: true,
    },

    {
      title: 'Inventory Management (JS + Flask API)',
      description:
        'An inventory management system with JavaScript-driven UI flows and a Flask-based backend API.',
      longDesc:
        'Implements inventory operations for customers, orders, products, and settings in JavaScript and integrates a Python Flask API for backend functionality—suggesting a client-server architecture.',
      tech: [
        { name: 'JavaScript', color: 'text-yellow-400' },
        { name: 'HTML', color: 'text-orange-500' },
        { name: 'CSS', color: 'text-blue-500' },
        { name: 'Python', color: 'text-yellow-400' },
        { name: 'Flask', color: 'text-gray-500 dark:text-gray-200' },
        { name: 'Shell', color: 'text-gray-400' },
        { name: 'Docker', color: 'text-gray-400' },
        { name: 'Docker-Compose', color: 'text-gray-400' },
        { name: 'Jenkins', color: 'text-gray-400' },
        { name: 'AWS', color: 'text-gray-400' },
      ],
      github: 'https://github.com/GalexyBrain/InventoryManagement',
      live: null,
      gradient: 'from-cyan-500 via-sky-500 to-blue-600',
      category: 'Full-Stack',
      featured: false,
    },

    {
      title: 'Inventory Management Desktop Software',
      description:
        'A Java Swing desktop application for inventory workflows with persistent storage in MySQL.',
      longDesc:
        'Supports item masters, stock-in/stock-out, price updates, user accounts, report generation, and database/table/user creation directly from the UI—built with Java Swing and backed by MySQL.',
      tech: [
        { name: 'Java', color: 'text-red-500' },
        { name: 'Java Swing', color: 'text-gray-400' },
        { name: 'MySQL', color: 'text-blue-400' },
      ],
      github: 'https://github.com/GalexyBrain/InventoryManagement-Software',
      live: null,
      gradient: 'from-red-500 via-rose-500 to-orange-600',
      category: 'Desktop App',
      featured: false,
    },

    {
      title: 'Legal Assistant (Client–Lawyer + AI)',
      description:
        'A full-stack legal assistant: lawyer discovery, messaging, and an AI chat endpoint grounded in case PDFs with citations.',
      longDesc:
        'Flask API with JWT auth and role-based access control, plus discovery via text search and geo-radius filtering. Includes client-to-lawyer messaging and a Gemini + LangChain ReAct chat endpoint grounded in pre-indexed case PDFs using FAISS vector search. A Next.js frontend handles UI and API consumption.',
      tech: [
        { name: 'Next.js', color: 'text-gray-500 dark:text-gray-200' },
        { name: 'TypeScript', color: 'text-blue-500' },
        { name: 'React', color: 'text-cyan-400' },
        { name: 'Tailwind CSS', color: 'text-sky-400' },
        { name: 'Python', color: 'text-yellow-400' },
        { name: 'Flask', color: 'text-gray-500 dark:text-gray-200' },
        { name: 'LangChain', color: 'text-violet-400' },
        { name: 'Google Gemini API', color: 'text-blue-500' },
        { name: 'FAISS', color: 'text-emerald-400' },
        { name: 'JWT Auth', color: 'text-amber-400' },
        { name: 'Docker', color: 'text-gray-400' },
      ],
      github: 'https://github.com/GalexyBrain/LegalAssistant',
      live: null,
      gradient: 'from-emerald-500 via-cyan-500 to-blue-600',
      category: 'Full-Stack + AI',
      featured: true,
    },

    {
      title: 'Lovable Clone (Agentic n8n Workflow)',
      description:
        'An n8n workflow where a Gemini-powered agent executes local filesystem actions from chat prompts.',
      longDesc:
        'Uses a LangChain Agent powered by Google Gemini to interpret commands and run shell-based tools for creating/overwriting files, listing/creating directories, and reading file contents. Includes an optional step to scaffold a fresh Vite + React app.',
      tech: [
        { name: 'n8n', color: 'text-pink-500' },
        { name: 'LangChain', color: 'text-violet-400' },
        { name: 'Google Gemini API', color: 'text-blue-500' },
        { name: 'Shell Tools', color: 'text-gray-400' },
      ],
      github: 'https://github.com/GalexyBrain/LovebleClone',
      live: null,
      gradient: 'from-purple-500 via-fuchsia-500 to-pink-600',
      category: 'AI Agents + Automation',
      featured: false,
    },

    {
      title: 'Malicious URL Defence (FGSM / PGD Research)',
      description:
        'Research-focused code for malicious URL classification and robustness evaluation against adversarial attacks such as FGSM and PGD.',
      longDesc:
        'Trains baseline ML/DL models for URL classification, builds defensive feature datasets, and evaluates robustness using FGSM/PGD-style attacks. Includes defensive modeling (including a LightGBM-based approach mentioned in the project description).',
      tech: [
        { name: 'Python', color: 'text-yellow-400' },
        { name: 'TensorFlow', color: 'text-orange-500' },
        { name: 'PyTorch', color: 'text-red-500' },
        { name: 'scikit-learn', color: 'text-orange-400' },
        { name: 'LightGBM', color: 'text-emerald-400' },
        { name: 'Deep Learning', color: 'text-gray-400' },
        { name: 'Adverserial Robustness', color: 'text-gray-400' },
      ],
      github: 'https://github.com/GalexyBrain/Malicious-URL-DefenceFor-AdvAttacks-FGSM-PGD-',
      live: null,
      gradient: 'from-orange-500 via-red-500 to-rose-600',
      category: 'ML Security',
      featured: true,
    },

    {
      title: 'MLP Defence (Adversarial Robustness Evaluation)',
      description:
        'A project evaluating robustness of a three-class detector-aware MLP under surrogate-driven adversarial perturbations.',
      longDesc:
        'Implements and evaluates a residual MLP with softmax head to classify benign/malicious/adversarial inputs. Tests transfer attacks (FGSM/IFGSM/PGD) and optionally integrates an external adversarial detector (LightGBM) to measure impact.',
      tech: [
        { name: 'Python', color: 'text-yellow-400' },
        { name: 'PyTorch', color: 'text-red-500' },
        { name: 'scikit-learn', color: 'text-orange-400' },
        { name: 'Shell', color: 'text-gray-400' },
        { name: 'LightGBM', color: 'text-emerald-400' },
        { name: 'Deep Learning', color: 'text-gray-400' },
      ],
      github: 'https://github.com/GalexyBrain/MLP_Defence',
      live: null,
      gradient: 'from-slate-600 via-gray-700 to-zinc-800',
      category: 'ML Security',
      featured: false,
    },

    {
      title: 'Notebook (PDF → Structured Notes with Gemini)',
      description:
        'A full-stack app that converts multiple PDFs into structured, intelligent notes using the Google Gemini API.',
      longDesc:
        'Processes PDFs with Gemini-driven analysis and structured note generation, backed by a Flask REST API. Includes caching strategies (e.g., MD5 + semantic hashing) to reduce reprocessing and delivers styled PDF output. Frontend uses React with modern tooling.',
      tech: [
        { name: 'Python', color: 'text-yellow-400' },
        { name: 'Flask', color: 'text-gray-500 dark:text-gray-200' },
        { name: 'Google Gemini API', color: 'text-blue-500' },
        { name: 'React', color: 'text-cyan-400' },
        { name: 'Vite', color: 'text-purple-500' },
        { name: 'Tailwind CSS', color: 'text-sky-400' },
        { name: 'Docker', color: 'text-blue-500' },
        { name: 'LangChain', color: 'text-violet-400' },
      ],
      github: 'https://github.com/GalexyBrain/Notebook',
      live: null,
      gradient: 'from-blue-500 via-cyan-500 to-emerald-600',
      category: 'Full-Stack + AI',
      featured: true,
    },

    {
      title: 'Open Gemini Deep Research Assistant',
      description:
        'An open-source research assistant that performs deep, multi-layered research with citations using Google Gemini.',
      longDesc:
        'Automates “deep research” by generating follow-up questions, expanding breadth/depth, and processing multiple research queries concurrently. Produces comprehensive final reports with citations and supports multiple research modes (fast/balanced/comprehensive).',
      tech: [
        { name: 'Python', color: 'text-yellow-400' },
        { name: 'Google Gemini API', color: 'text-blue-500' },
        { name: 'Docker', color: 'text-blue-500' },
        { name: 'Requests', color: 'text-emerald-400' },
      ],
      github: 'https://github.com/GalexyBrain/open-gemini-deep-research',
      live: null,
      gradient: 'from-indigo-500 via-blue-500 to-cyan-600',
      category: 'AI Research Tools',
      featured: false,
    },

    {
      title: 'Plant Disease Detection (Model Comparison)',
      description:
        'A research project comparing multiple ML/DL models for plant disease detection with rigorous evaluation metrics.',
      longDesc:
        'Implements and evaluates CNNs, ResNet, ViT, Decision Trees, and SVMs. Reports accuracy/precision/recall/F1/AUC/MCC/Cohen’s Kappa and produces plots including training curves, confusion matrices, ROC, and PR curves.',
      tech: [
        { name: 'Python', color: 'text-yellow-400' },
        { name: 'PyTorch', color: 'text-red-500' },
        { name: 'TensorFlow', color: 'text-orange-500' },
        { name: 'scikit-learn', color: 'text-orange-400' },
        { name: 'pandas', color: 'text-indigo-400' },
        { name: 'OpenCV', color: 'text-green-500' },
        { name: 'Shell', color: 'text-gray-400' },
        { name: 'Computer Vision', color: 'text-gray-400' },
        { name: 'Vision Transformer', color: 'text-gray-400' },
      ],
      github: 'https://github.com/GalexyBrain/Plant-disease-detection',
      live: null,
      gradient: 'from-green-500 via-lime-500 to-emerald-600',
      category: 'Machine Learning',
      featured: true,
    },

    {
      title: 'R Programming (VTU Assignments)',
      description: 'A repository of solutions for 11 VTU R programming assignments.',
      longDesc:
        'Provides practical R code examples aligned to the VTU curriculum requirements, covering foundational programming tasks and exercises.',
      tech: [{ name: 'R', color: 'text-sky-400' }],
      github: 'https://github.com/GalexyBrain/R-Programming-For-VTU',
      live: null,
      gradient: 'from-sky-500 via-blue-500 to-indigo-600',
      category: 'Academics',
      featured: false,
    },

    {
      title: 'Scholar Nest',
      description:
        'A modern web app that helps students discover and manage scholarship opportunities with search, filters, and detail pages.',
      longDesc:
        'Built with React + TypeScript (Vite) and styled with Tailwind CSS. Supports dark mode and is deployed via Vercel for CI/CD.',
      tech: [
        { name: 'TypeScript', color: 'text-blue-500' },
        { name: 'React', color: 'text-cyan-400' },
        { name: 'Vite', color: 'text-purple-500' },
        { name: 'Tailwind CSS', color: 'text-sky-400' },
        { name: 'Vercel', color: 'text-gray-500 dark:text-gray-200' },
      ],
      github: 'https://github.com/GalexyBrain/Scholar-Nest',
      live: null,
      gradient: 'from-violet-500 via-fuchsia-500 to-rose-600',
      category: 'Frontend',
      featured: false,
    },

    {
      title: 'Scholarship Agent (Scraping + Structured Output)',
      description:
        'A Python agent that extracts scholarship details using web search + structured generation.',
      longDesc:
        'Uses LangChain for structured output and integrates Google Gemini API for generative reasoning. Uses Tavily-Python for searching/extraction/crawling to gather scholarship information.',
      tech: [
        { name: 'Python', color: 'text-yellow-400' },
        { name: 'LangChain', color: 'text-violet-400' },
        { name: 'Google Gemini API', color: 'text-blue-500' },
        { name: 'Tavily', color: 'text-emerald-400' },
        { name: 'NumPy', color: 'text-blue-400' },
        { name: 'MCP Server', color: 'text-gray-400' },
        { name: 'Docker', color: 'text-gray-400' },
        { name: 'Web Scraping', color: 'text-gray-400' },
      ],
      github: 'https://github.com/GalexyBrain/ScholarShip_Agent',
      live: null,
      gradient: 'from-emerald-500 via-sky-500 to-indigo-600',
      category: 'AI Agents',
      featured: true,
    },

    {
      title: 'Sentinal Site (Hackathon Frontend)',
      description:
        'A React + TypeScript frontend for the Sentinel hack 5.0 event, built with Vite and Tailwind.',
      longDesc:
        'Implements event-focused UI components (info, registration, scheduling). Project evidence also indicates TensorFlow integration in one page.',
      tech: [
        { name: 'TypeScript', color: 'text-blue-500' },
        { name: 'React', color: 'text-cyan-400' },
        { name: 'Vite', color: 'text-purple-500' },
        { name: 'Tailwind CSS', color: 'text-sky-400' },
        { name: 'TensorFlow', color: 'text-orange-500' },
      ],
      github: 'https://github.com/GalexyBrain/SentinalSite',
      live: null,
      gradient: 'from-cyan-500 via-blue-500 to-indigo-600',
      category: 'Frontend',
      featured: false,
    },

    {
      title: 'Simple Java Maven App (Jenkins Tutorial)',
      description:
        'A simple Java “Hello world” app structured to demonstrate a Jenkins CI/CD pipeline with Maven.',
      longDesc:
        'Includes unit tests and pipeline-related scripts, intended as a tutorial-style repo for building and delivering a Java project via Jenkins and Maven.',
      tech: [
        { name: 'Java', color: 'text-red-500' },
        { name: 'Maven', color: 'text-amber-400' },
        { name: 'Jenkins', color: 'text-red-400' },
        { name: 'Shell', color: 'text-gray-400' },
        { name: 'JUnit', color: 'text-green-400' },
      ],
      github: 'https://github.com/GalexyBrain/simple-java-maven-app',
      live: null,
      gradient: 'from-red-500 via-amber-500 to-yellow-600',
      category: 'CI/CD + Build Tools',
      featured: false,
    },

    {
      title: 'Voting API (Flask)',
      description: 'A Flask-based API project (limited project metadata available in the current summary).',
      longDesc:
        'The available evidence indicates a Python + Flask codebase, but the goal and detailed behavior are not clearly documented in the provided summary.',
      tech: [
        { name: 'Python', color: 'text-yellow-400' },
        { name: 'Flask', color: 'text-gray-500 dark:text-gray-200' },
        { name: 'Block Chain Integration', color: 'text-gray-400' },
      ],
      github: 'https://github.com/GalexyBrain/VotingApi',
      live: null,
      gradient: 'from-sky-500 via-blue-500 to-indigo-600',
      category: 'Backend',
      featured: false,
    },

    {
      title: 'Recursive Deep Research CLI (WebScraping)',
      description:
        'A command-line tool that recursively expands a query into follow-up research tasks and produces structured outputs.',
      longDesc:
        'Uses the Google Gemini API and Google Search tooling to grow an initial prompt into a tree of research questions, tracking progress and sources in a hierarchical structure. Generates a JSON research tree and an optional Markdown report, with Pydantic models for structured validation.',
      tech: [
        { name: 'Python', color: 'text-yellow-400' },
        { name: 'Google Gemini API', color: 'text-blue-500' },
        { name: 'Pydantic', color: 'text-emerald-400' },
        { name: 'CLI Tooling', color: 'text-gray-400' },
      ],
      github: 'https://github.com/GalexyBrain/WebScraping',
      live: null,
      gradient: 'from-emerald-500 via-teal-500 to-sky-600',
      category: 'AI Research Tools',
      featured: false,
    },
  ];


function App() {
  return (
    <ThemeProvider>
      <div className="App min-h-screen bg-white dark:bg-dark-400 transition-colors duration-300">
        <Navbar />
        <Hero />
        <About />
        <Skills />
        <Projects projects={projects} />
        <Experience />
        <GitHub />
        <Contact />
        <Footer />
      </div>
    </ThemeProvider>
  );
}

export default App;
