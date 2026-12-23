// Initialize AOS animations
if (typeof AOS !== 'undefined') {
    AOS.init({
        once: true,
        duration: 800,
        offset: 80
    });
}

// Masonry instance
let msnry = null;

function initMasonry() {
    const grid = document.getElementById('projectsMasonryGrid');
    if (!grid || typeof Masonry === 'undefined') return;

    msnry = new Masonry(grid, {
        itemSelector: '.project-card',
        columnWidth: '.grid-sizer',
        gutter: '.gutter-sizer',
        percentPosition: true,
        transitionDuration: '0.35s'
    });

    if (typeof imagesLoaded !== 'undefined') {
        imagesLoaded(grid, function () {
            if (msnry) msnry.layout();
        });
    }

    // Additional layout checks to guarantee clean layout after fonts & styles render
    setTimeout(() => {
        if (msnry) msnry.layout();
    }, 200);
}


// Category Filtering with Masonry Integration
const filterButtons = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.projects-masonry .project-card');

// Sync hero project stat and category filter counts from DOM so they never drift
const majorProjectsCount = document.getElementById('majorProjectsCount');
if (majorProjectsCount) majorProjectsCount.textContent = projectCards.length;
filterButtons.forEach(btn => {
    const countEl = btn.querySelector('.filter-count');
    if (!countEl) return;
    const filter = btn.getAttribute('data-filter');
    countEl.textContent = filter === 'all'
        ? projectCards.length
        : [...projectCards].filter(c => (c.getAttribute('data-category') || '').split(' ').includes(filter)).length;
});

filterButtons.forEach(button => {
    button.addEventListener('click', () => {
        filterButtons.forEach(btn => btn.classList.remove('active'));
        button.classList.add('active');

        const filter = button.getAttribute('data-filter');

        projectCards.forEach(card => {
            const categories = (card.getAttribute('data-category') || '').split(' ');
            const matches = (filter === 'all' || categories.includes(filter));

            if (matches) {
                card.classList.remove('is-hidden');
                if (msnry) msnry.unignore(card);
            } else {
                card.classList.add('is-hidden');
                if (msnry) msnry.ignore(card);
            }
        });

        // Trigger Masonry recalculation
        if (msnry) {
            msnry.layout();
        }
    });
});

// Navigation Active State on Scroll
const navItems = document.querySelectorAll('.nav-bar .nav-item[data-section]');
window.addEventListener('scroll', () => {
    const scrollY = window.pageYOffset || document.documentElement.scrollTop;

    const sections = ['hero', 'work', 'research', 'contact'];
    let currentSection = 'hero';

    sections.forEach(secId => {
        const element = document.getElementById(secId);
        if (element) {
            const rect = element.getBoundingClientRect();
            if (rect.top <= 200 && rect.bottom >= 200) {
                currentSection = secId;
            }
        }
    });

    navItems.forEach(item => {
        const target = item.getAttribute('data-section');
        if (target === currentSection) {
            item.classList.add('active');
        } else if (target !== 'skills') {
            item.classList.remove('active');
        }
    });
});

// Typewriter Effect
const jobTitles = [
    'AI, Systems & Full-Stack',
    'Autonomous AI & Agentic RAG',
    'High-Performance Go Systems',
    'Full-Stack Web Applications'
];

let titleIndex = 0;
let charIndex = 0;
let isDeleting = false;
const typedElement = document.getElementById('typed-job-title');

function typeEffect() {
    if (!typedElement) return;

    const currentTitle = jobTitles[titleIndex];

    if (isDeleting) {
        typedElement.textContent = currentTitle.substring(0, charIndex - 1);
        charIndex--;
    } else {
        typedElement.textContent = currentTitle.substring(0, charIndex + 1);
        charIndex++;
    }

    let typeSpeed = isDeleting ? 40 : 80;

    if (!isDeleting && charIndex === currentTitle.length) {
        typeSpeed = 2200;
        isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        titleIndex = (titleIndex + 1) % jobTitles.length;
        typeSpeed = 400;
    }

    setTimeout(typeEffect, typeSpeed);
}

// Close Modals on Escape Key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        closeSkillModal();
        closeProjectModal();
    }
});

// Detailed Project Data for Modal Display
const projectsDetailsData = {
    unbiasme: {
        title: "UnbiasMe",
        category: "AI & Full-Stack",
        description: "UnbiasMe is a psychology-based web application engineered to help users discover cognitive biases, subconscious decision patterns, and personality traits through structured AI assessments. Includes daily insights, analytical questionnaires, and secure session management.",
        tags: ["AI", "React.js", "Python", "Flask", "Tailwind CSS", "MongoDB"],
        architecture: "• Asynchronous Python backend executing lightweight NLP pipelines to score cognitive metrics.\n• Stateful Flask session layer with secure cryptographic tokens and React context state.\n• Responsive data visualization dashboard highlighting cognitive bias frequencies.\n• Open source repository available on GitHub.",
        link: "https://github.com/Sooriya04/unbiasme",
        linkText: "View GitHub Repository"
    },
    searqon: {
        title: "Searqon",
        category: "Systems & Search Intelligence",
        description: "An open-source, self-hosted web intelligence engine written in pure Go. Concurrently scrapes, crawls, normalizes, ranks, and synthesizes unstructured information across the web with ultra-low latency.",
        tags: ["Go", "Concurrency", "Web Crawling", "Search Ranking", "Self-Hosted", "Docker Hub"],
        architecture: "• Goroutine and channel concurrency architecture to dispatch parallel queries across multiple web indexes.\n• Custom keyword-density ranking algorithms with minimal heap memory footprint.\n• HTML normalization and content cleaning pipeline designed for low-resource environments.\n• Official Docker image published to Docker Hub (sooriya04/searqon) for zero-dependency container deployment.\n• Zero external runtime dependencies; ships as a single statically compiled binary.",
        docker: "https://hub.docker.com/r/sooriya04/searqon",
        github: "https://github.com/Sooriya04/Searqon"
    },
    fogoe: {
        title: "Fogoe",
        category: "Developer Tooling & CLI",
        description: "A zero-configuration, interactive scaffolding command-line utility built to generate production-ready Express or Fastify backend architectures in seconds. Ships with pre-configured templates, logging, and linting setups.",
        tags: ["Node.js", "CLI", "Express", "Fastify", "npm Package", "Winston"],
        architecture: "• Interactive CLI prompts powered by Inquirer.js with zero initial configuration required.\n• Templating engine generating clean folder structures, Dockerfiles, and ESLint/Prettier configs.\n• Published to the official npm registry with rapid startup and cross-platform compatibility.\n• Pluggable template architecture supporting database integrations (Postgres, MongoDB, Redis).",
        link: "https://www.npmjs.com/package/fogoe",
        linkText: "View on npm"
    },
    'paper-drift': {
        title: "paper-drift",
        category: "WebAssembly & AI Document Engine",
        description: "A high-density, zero-Python, zero-Chromium WebAssembly document parser, HTML renderer, and Markdown engine with GFM tables and math preservation. Slashes AI agent token ingestion costs by 90%+ without requiring heavy Python containers or headless browser microservices.",
        tags: ["WebAssembly (WASM)", "JavaScript", "MuPDF", "Agentic RAG", "Markdown Engine", "CLI", "npm Package", "Node.js"],
        architecture: "• Zero-Python, zero-Chromium architecture executing compiled WebAssembly directly inside V8 runtimes (Node.js, Bun, browsers) under 20 KB package footprint.\n• Recursive XY-Cut spatial ordering algorithm resolving multi-column papers and eliminating column interweaving.\n• Geometric table discovery and gutter slicing into GitHub Flavored Markdown (GFM) pipe tables with universal unicode math exponent normalization.\n• Dual-layer HTML mode pairing high-DPI background raster rendering with a 1:1 selectable, searchable text overlay.\n• Published to npm (paper-drift) and built specifically for LLM and Agentic RAG token ingestion, processing pages in under 50ms with 100% local privacy.",
        npm: "https://www.npmjs.com/package/paper-drift",
        github: "https://github.com/Sooriya04/Paper-Drift"
    },
    sourcebook: {
        title: "SourceBook",
        category: "Local AI & Agentic RAG",
        description: "An open-source, local-first NotebookLM + Perplexity hybrid platform. Unifies concurrent metasearch across SearXNG & DuckDuckGo, high-speed document parsing, and grounded contextual synthesis with strict numerical citations (`[1]`, `[2]`) using local Ollama or cloud LLMs.",
        tags: ["Go", "React 19", "Vite", "Agentic RAG", "SQLite WAL", "Docker", "Ollama", "SearXNG"],
        architecture: "• High-performance Go backend dispatching concurrent worker pools for multi-provider metasearch and web scraping.\n• Integrated Searqon text normalization and clean markdown extraction pipeline for web content and documents.\n• Local-first persistence layer powered by SQLite in WAL mode with embedded vector similarity search.\n• Pluggable LLM inference engine supporting local Ollama models (gemma2, phi4-mini, llama3.3) and cloud APIs (OpenAI, Groq, NVIDIA NIM).\n• Full study suite synthesizing automated flashcards, quizzes, study guides, and interactive mind maps with strict verifiable citations.",
        link: "https://github.com/Sooriya04/Sourcebook",
        linkText: "View GitHub Repository"
    },
    'research-copilot': {
        title: "Research Copilot",
        category: "Autonomous AI & Agentic RAG",
        description: "Research Copilot is an autonomous AI research engineering platform that streamlines scientific workflows—from discovering and analyzing academic literature to executing code repositories, verifying empirical findings, and compiling LaTeX drafts.",
        tags: ["Python", "Agentic RAG", "Model Context Protocol (MCP)", "Knowledge Graphs", "Vector Database", "LLMs"],
        architecture: "• Multi-agent coordination pipeline assigning specialized roles (literature surveyor, code reproducer, draft writer).\n• Grounded Agentic RAG combining vector embeddings with structured Knowledge Graphs.\n• Model Context Protocol (MCP) execution sandbox for safely running and validating open-source research code.\n• Automated methodology and benchmark extraction with citation-aware LaTeX compilation.",
        link: "https://github.com/Sooriya04/Research-Copilot",
        linkText: "View GitHub Repository"
    },
    'tce-bonafide': {
        title: "TCE Bonafide Application",
        category: "Production Full-Stack Web",
        description: "A production certificate automation platform built for Thiagarajar College of Engineering. Digitizes the end-to-end student bonafide certificate request, approval, and verified PDF generation pipeline. Currently deployed live in production serving students and faculty.",
        tags: ["React (Vite)", "Express.js", "PostgreSQL", "Redis", "Passwordless OTP", "Winston Telemetry"],
        architecture: "• High-throughput Express backend with PostgreSQL relational schema for student records.\n• Passwordless OTP verification preventing unauthorized requests and reducing friction.\n• Redis caching layer for active sessions and dynamic administrative dashboard queries.\n• Structured Winston logging telemetry with automated cron-based document cleanup.\n• Live in production at bonafideapp.tceapps.in.",
        link: "https://bonafideapp.tceapps.in",
        linkText: "Open Production App (bonafideapp.tceapps.in)"
    },
    slimstack: {
        title: "SlimStack",
        category: "AI & Systems (v0.1.0 Alpha)",
        description: "The unbloated AI stack. A minimal, strictly typed, async-first Python library for LLM inference, autonomous agents, structured outputs, RAG, and durable execution—with only httpx, pydantic, and uuid6 in core.",
        tags: ["Python", "AI Agents", "HITL", "Checkpointing", "RAG", "Structured Output", "Asyncio", "Pydantic"],
        architecture: "• Tiny core footprint: 13 total installed packages (httpx, pydantic, uuid6 + transitive) vs 39 for LangChain; lazy PEP 562 imports at 59.6 ms median.\n• OpenAI-compatible Model client with sync, async, SSE streaming, and configurable RetryPolicy (exponential backoff, jitter, Retry-After).\n• Async-first Agent loop with @tool schema reflection, bounded concurrent tool execution, worker-thread offloading, and execution budgets.\n• Human-in-the-Loop (HITL) ApprovalPolicy for pausing/resuming tool calls (approve, reject, edit, cancel).\n• Durable checkpointing & process-restart resume across InMemory, JSONL, and SQLite stores with retention policies.\n• Built-in parsers with bounded correction, memory modules, RAG loaders/chunkers/embeddings, and optional extras (pdf, chroma, faiss, qdrant).\n• Zero-I/O typed lifecycle event observability via CallbackHandler and contextvars.",
        link: "https://github.com/Sooriya04/slimstack",
        linkText: "View GitHub Repository"
    },
    'antigravity-sdk': {
        title: "Antigravity SDK",
        category: "AI SDK & OpenAI Bridge (In Development)",
        description: "A lightweight Python SDK and drop-in OpenAI-compatible bridge server wrapping the Antigravity (agy) CLI in headless mode. Brings real-time token streaming, tool execution interception, and stateful multi-turn sessions to any Python application or OpenAI client.",
        tags: ["Python", "OpenAI Bridge", "SSE Streaming", "CLI Wrapper", "Asyncio", "Agents"],
        architecture: "• Native sync (Antigravity) and async (AsyncAntigravity) Python clients.\n• Real-time SSE & generator token streaming parsed directly from agy's NDJSON output.\n• Live agent tool interception for inspecting run_command, view_file, and other tool events.\n• Stateful multi-turn Conversation tracking with automatic UUID mapping and token accounting.\n• Drop-in agy-bridge server exposing /v1/chat/completions and /v1/models.",
        link: "https://github.com/Sooriya04/antigravity-sdk",
        linkText: "View GitHub Repository"
    }
};

function openProjectDetails(projectId) {
    const project = projectsDetailsData[projectId];
    if (!project) return;

    document.getElementById('projectModalTitle').textContent = project.title;
    document.getElementById('projectModalCategory').textContent = project.category;
    document.getElementById('projectModalDescription').textContent = project.description;

    const tagsContainer = document.getElementById('projectModalTags');
    tagsContainer.innerHTML = '';
    project.tags.forEach(tag => {
        const span = document.createElement('span');
        span.className = 'modal-tag';
        span.textContent = tag;
        tagsContainer.appendChild(span);
    });

    const architectureSection = document.getElementById('projectModalArchitectureSection');
    const architectureContent = document.getElementById('projectModalArchitecture');
    if (project.architecture) {
        architectureContent.textContent = project.architecture;
        architectureSection.style.display = 'block';
    } else {
        architectureSection.style.display = 'none';
    }

    const modalFooter = document.querySelector('.modal-footer-action');
    if (modalFooter) {
        modalFooter.innerHTML = '';
        let hasPrimary = false;

        const appendBtn = (href, label, iconClass) => {
            const btn = document.createElement('a');
            btn.href = href;
            btn.target = '_blank';
            btn.rel = 'noopener noreferrer';
            btn.className = 'modal-action-btn';
            if (hasPrimary) {
                btn.style.background = 'var(--card-bg-subtle)';
                btn.style.color = 'var(--text-primary)';
                btn.style.border = '1px solid var(--border-color)';
            }
            btn.innerHTML = `<span>${label}</span> <i class="${iconClass} ms-1"></i>`;
            modalFooter.appendChild(btn);
            hasPrimary = true;
        };

        if (project.link) {
            appendBtn(project.link, project.linkText || 'Open Project Link', 'fas fa-external-link-alt');
        }
        if (project.npm) {
            appendBtn(project.npm, 'View on npm', 'fab fa-npm');
        }
        if (project.docker) {
            appendBtn(project.docker, 'Docker Hub', 'fab fa-docker');
        }
        if (project.github) {
            appendBtn(project.github, 'View GitHub Repository', 'fab fa-github');
        }
    }

    const modal = document.getElementById('projectModal');
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeProjectModal() {
    const modal = document.getElementById('projectModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
}

// Theme Toggle Logic
const themeToggle = document.getElementById('themeToggle');
const savedTheme = localStorage.getItem('theme');

// Set dark mode by default or if stored as dark
if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
} else if (!savedTheme && window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches) {
    document.body.classList.add('dark-mode');
}

if (themeToggle) {
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const isDark = document.body.classList.contains('dark-mode');
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });
}

// Scroll Progress Bar Update
window.addEventListener('scroll', () => {
    const winScroll = document.documentElement.scrollTop || document.body.scrollTop;
    const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
    const progress = document.getElementById('scrollProgressBar');
    if (progress) {
        progress.style.width = scrolled + '%';
    }
});

// Spotlight Card Hover Coordinates Tracker
const masonryGrid = document.getElementById('projectsMasonryGrid');
if (masonryGrid) {
    masonryGrid.addEventListener('mousemove', (e) => {
        const cards = masonryGrid.querySelectorAll('.project-card');
        cards.forEach(card => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            card.style.setProperty('--mouse-x', `${x}px`);
            card.style.setProperty('--mouse-y', `${y}px`);
        });
    });
}

// Window resize listener for Masonry layout
window.addEventListener('resize', () => {
    if (msnry) {
        msnry.layout();
    }
});

// Copy Email Helper
function copyEmail() {
    const email = 'sooriya.work@gmail.com';
    navigator.clipboard.writeText(email).then(() => {
        const label = document.getElementById('copyEmailLabel');
        if (label) {
            label.textContent = 'Copied! ✓';
            setTimeout(() => {
                label.textContent = 'Copy';
            }, 3000);
        }
    }).catch(() => {
        prompt('Copy to clipboard: Ctrl+C, Enter', email);
    });
}

// Portfolio Contact Form Submission
const portfolioContactForm = document.getElementById('portfolioContactForm');
if (portfolioContactForm) {
    portfolioContactForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        const submitBtn = document.getElementById('contactSubmitBtn');
        const alertBox = document.getElementById('formStatusAlert');
        const name = (document.getElementById('contactName') || {}).value || '';
        const email = (document.getElementById('contactEmail') || {}).value || '';
        const subject = (document.getElementById('contactSubject') || {}).value || 'Portfolio Contact';
        const message = (document.getElementById('contactMessage') || {}).value || '';

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = '<span>Sending...</span> <i class="fas fa-spinner fa-spin ms-1"></i>';
        }

        const mailtoSubject = encodeURIComponent(subject || 'Portfolio Inquiry');
        const mailtoBody = encodeURIComponent(`Hi Sooriya,\n\n${message}\n\n---\nFrom: ${name} (${email})`);
        const mailtoUrl = `mailto:sooriya.work@gmail.com?subject=${mailtoSubject}&body=${mailtoBody}`;
        const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=sooriya.work@gmail.com&su=${mailtoSubject}&body=${mailtoBody}`;

        try {
            const payload = {
                access_key: "f91a3bd1-daab-4de0-9518-f9cdbba2b0e1",
                name: name,
                email: email,
                subject: subject,
                message: message
            };

            const response = await fetch('https://api.web3forms.com/submit', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            const data = await response.json().catch(() => ({}));
            if (response.ok && data.success) {
                if (alertBox) {
                    alertBox.className = 'form-status-alert success';
                    alertBox.innerHTML = '<i class="fas fa-check-circle me-2"></i> Message sent successfully! I will get back to you shortly.';
                    alertBox.style.display = 'flex';
                }
                portfolioContactForm.reset();
                setTimeout(() => {
                    if (alertBox) alertBox.style.display = 'none';
                }, 8000);
            } else {
                throw new Error(data.message || 'API submission blocked');
            }
        } catch (err) {
            // Provide instant, clickable direct actions so delivery is 100% guaranteed
            if (alertBox) {
                alertBox.className = 'form-status-alert info';
                alertBox.innerHTML = `
                    <div style="font-weight: 700; margin-bottom: 4px; color: var(--text-primary); font-size: 13.5px;">
                        <i class="fas fa-paper-plane me-1"></i> Send your message directly:
                    </div>
                    <div class="alert-actions">
                        <a href="${gmailUrl}" target="_blank" rel="noopener noreferrer" class="btn-alert-action">
                            <i class="fas fa-envelope me-1"></i> Open in Gmail (Web)
                        </a>
                        <a href="${mailtoUrl}" class="btn-alert-action btn-alert-secondary">
                            <i class="fas fa-desktop me-1"></i> Default Mail Client
                        </a>
                    </div>
                `;
                alertBox.style.display = 'flex';
            }
            // Also attempt direct mailto trigger
            try {
                window.location.href = mailtoUrl;
            } catch (e) {}
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = '<span>Send Message</span> <i class="fas fa-paper-plane ms-1"></i>';
            }
        }
    });
}

// Smooth Anchor Scrolling for all # hash links
document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href && href.startsWith('#') && href.length > 1) {
            const target = document.querySelector(href);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
                history.pushState(null, null, href);
                if (typeof AOS !== 'undefined') {
                    setTimeout(() => AOS.refresh(), 200);
                }
            }
        }
    });
});

// Run Initial Setup
document.addEventListener('DOMContentLoaded', () => {
    typeEffect();
    initMasonry();

    // Set dynamic current year in footer
    const yearElement = document.getElementById('current-year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
});

// Fallback in case DOMContentLoaded already fired
if (document.readyState === 'interactive' || document.readyState === 'complete') {
    typeEffect();
    initMasonry();
}