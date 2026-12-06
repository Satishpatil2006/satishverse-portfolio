
"use client";

import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  Code2,
  Briefcase,
  Mail,
  Sparkles,
  GraduationCap,
  Award,
  Rocket,
  BrainCircuit,
  Cloud,
  Database,
  Target,
  Terminal,
  Layers,
} from "lucide-react";

import UniverseCanvas from "@/components/UniverseCanvas";

/* PROJECTS */

const projects = [
  {
    number: "01",
    name: "PocketAI",
    type: "AI / Flutter / Voice Assistant",
    description:
      "An Android personal AI assistant exploring voice interaction, speech recognition, text-to-speech and hands-free experiences.",
    status: "In Development",
    icon: BrainCircuit,
    technologies: ["Flutter", "Dart", "Speech Recognition", "AI"],
    github: "https://github.com/Satishpatil2006",
  },
  {
    number: "02",
    name: "GitOps Flutter App",
    type: "Flutter / GitHub Actions / CI",
    description:
      "A Flutter application project with an automated GitHub Actions continuous integration workflow.",
    status: "CI Workflow Tested",
    icon: Terminal,
    technologies: ["Flutter", "Git", "GitHub Actions", "CI"],
    github: "https://github.com/Satishpatil2006/gitops-flutter-app",
  },
  {
    number: "03",
    name: "ArtisanMitra AI",
    type: "AI / Android / Innovation",
    description:
      "An AI-focused project exploring digital opportunities for traditional artisans and handmade products.",
    status: "Project Exploration",
    icon: Layers,
    technologies: ["AI", "Android", "Innovation"],
    github: "https://github.com/Satishpatil2006",
  },
];

/* SKILLS */

const skillGroups = [
  {
    title: "Programming & Development",
    icon: Code2,
    skills: [
      "Python",
      "JavaScript",
      "TypeScript",
      "Dart",
      "HTML",
      "CSS",
      "React",
      "Next.js",
      "Flutter",
    ],
  },
  {
    title: "AI & Data Science",
    icon: BrainCircuit,
    skills: [
      "Artificial Intelligence",
      "Machine Learning",
      "Generative AI",
      "Pandas",
      "NumPy",
      "Matplotlib",
      "Data Analytics",
    ],
  },
  {
    title: "Cloud & Developer Tools",
    icon: Cloud,
    skills: [
      "AWS Cloud",
      "Git",
      "GitHub",
      "GitHub Actions",
      "Power BI",
      "VS Code",
    ],
  },
];

/* CERTIFICATES */

const certificates = [
  {
    number: "01",
    title: "Full Stack Web Development",
    provider: "Udemy",
    category: "WEB DEVELOPMENT",
    status: "Completed",
  },
  {
    number: "02",
    title: "AWS Cloud",
    provider: "AWS",
    category: "CLOUD COMPUTING",
    status: "Completed",
  },
  {
    number: "03",
    title: "Google Data Analytics",
    provider: "Google / Coursera",
    category: "DATA ANALYTICS",
    status: "Completed",
  },
  {
    number: "04",
    title: "Supervised Machine Learning: Regression and Classification",
    provider: "DeepLearning.AI / Stanford Online · Coursera",
    category: "MACHINE LEARNING",
    status: "In Progress",
  },
  {
    number: "05",
    title: "Data Science & Analytics",
    provider: "HP LIFE",
    category: "DATA SCIENCE",
    status: "Certificate Earned",
  },
  {
    number: "06",
    title: "Git & GitHub Hands-on Workshop",
    provider: "prash.codes",
    category: "DEVELOPER TOOLS",
    status: "Completed",
  },
  {
    number: "07",
    title: "Fundamentals of Cloud with AWS",
    provider: "Datta Meghe College of Engineering",
    category: "CLOUD COMPUTING",
    status: "Workshop Participation",
  },
];

/* CAREER INTERESTS */

const interests = [
  "Artificial Intelligence",
  "Machine Learning",
  "Generative AI",
  "AI Agents",
  "Full Stack Development",
  "Flutter Development",
  "Cloud Computing",
  "Data Analytics",
  "AI Automation",
  "AI Product Management",
];

/* MAIN PAGE */

export default function Home() {
  return (
    <main>
      {/* NAVBAR */}

      <nav className="navbar">
        <a href="#home" className="brand">
          SATISH<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#certificates">Certificates</a>
          <a href="#contact">Contact</a>
        </div>

        <a
          href="https://github.com/Satishpatil2006"
          target="_blank"
          rel="noreferrer"
          className="nav-cta"
        >
          Explore GitHub <ArrowUpRight size={15} />
        </a>
      </nav>

      {/* HERO */}

      <section className="hero" id="home">
        <div className="hero-grid" />

        <UniverseCanvas />

        <div className="hero-content">
          <motion.div
            className="availability"
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="status-dot" />
            OPEN TO INTERNSHIP OPPORTUNITIES
          </motion.div>

          <p className="hero-small">HELLO, WORLD. I'M</p>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            SATISH
            <br />
            <span>PATIL.</span>
          </motion.h1>

          <p className="hero-description">
            Artificial Intelligence & Data Science Engineering student.
            Exploring AI, software development, cloud computing and
            intelligent technologies to build meaningful digital products.
          </p>

          <div className="hero-actions">
            <a href="#projects" className="primary-button">
              Explore my universe <ArrowUpRight size={17} />
            </a>

            <a href="#contact" className="secondary-button">
              Let's connect
            </a>
          </div>

          <div className="hero-location">
            <Sparkles size={14} />
            MUMBAI, INDIA · AI & DATA SCIENCE
          </div>
        </div>

        <a href="#about" className="scroll-indicator">
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={15} />
        </a>

        <div className="hero-coordinate">MUMBAI / INDIA</div>
      </section>

      {/* ABOUT */}

      <section className="section about-section" id="about">
        <div className="section-label">01 / ABOUT ME</div>

        <div className="about-grid">
          <div>
            <p className="eyebrow">THE PERSON BEHIND THE CODE</p>

            <h2>
              Curious mind.
              <br />
              <span>Builder's mindset.</span>
            </h2>
          </div>

          <div className="about-copy">
            <p>
              I'm Satish Patil, an engineering student specializing in
              Artificial Intelligence and Data Science at Datta Meghe
              College of Engineering, Airoli.
            </p>

            <p>
              I am interested in developing intelligent applications,
              exploring machine learning, building full-stack websites
              and creating cross-platform mobile applications using Flutter.
            </p>

            <p>
              My learning journey also includes cloud computing, data
              analytics, developer tools and AI-powered automation.
            </p>

            <p>
              Currently, I am working on PocketAI, an Android personal
              assistant concept focused on voice interaction and
              hands-free experiences.
            </p>

            <span className="about-tag">
              ALWAYS LEARNING · ALWAYS BUILDING
            </span>
          </div>
        </div>
      </section>

      {/* QUICK PROFILE */}

      <section className="section stats-section">
        <div className="stats-grid">
          <div className="stat-card">
            <GraduationCap size={24} />
            <h3>BE</h3>
            <p>Engineering Student</p>
          </div>

          <div className="stat-card">
            <BrainCircuit size={24} />
            <h3>AI & DS</h3>
            <p>Specialization</p>
          </div>

          <div className="stat-card">
            <Rocket size={24} />
            <h3>Building</h3>
            <p>Practical Projects</p>
          </div>

          <div className="stat-card">
            <Target size={24} />
            <h3>Future Focus</h3>
            <p>AI & Software Development</p>
          </div>
        </div>
      </section>

      {/* SKILLS */}

      <section className="section skills-section" id="skills">
        <div className="section-label">02 / TECHNOLOGY UNIVERSE</div>

        <p className="eyebrow">MY TECHNICAL TOOLKIT</p>

        <h2>
          Technologies I <span>explore.</span>
        </h2>

        <p className="section-description">
          Technologies and tools I have studied, used in projects or
          continue to explore.
        </p>

        <div className="skill-groups">
          {skillGroups.map((group, index) => {
            const Icon = group.icon;

            return (
              <motion.div
                className="skill-group-card"
                key={group.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Icon size={28} />

                <h3>{group.title}</h3>

                <div className="skill-tags">
                  {group.skills.map((skill) => (
                    <span key={skill}>{skill}</span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>

      {/* PROJECTS */}

      <section className="section projects-section" id="projects">
        <div className="section-label">03 / PROJECT DIMENSION</div>

        <p className="eyebrow">SELECTED WORK</p>

        <h2>
          Ideas becoming <span>reality.</span>
        </h2>

        <p className="section-description">
          A selection of projects and practical explorations from my
          development journey.
        </p>

        <div className="projects-grid">
          {projects.map((project) => {
            const Icon = project.icon;

            return (
              <motion.article
                className="project-card"
                key={project.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="project-top">
                  <span>{project.number} / PROJECT</span>
                  <ArrowUpRight size={20} />
                </div>

                <div className="project-visual">
                  <div className="project-orbit">
                    <div className="project-core">
                      <Icon size={35} />
                    </div>
                  </div>
                </div>

                <p className="project-type">{project.type}</p>

                <h3>{project.name}</h3>

                <p className="project-description">
                  {project.description}
                </p>

                <div className="project-technologies">
                  {project.technologies.map((technology) => (
                    <span key={technology}>{technology}</span>
                  ))}
                </div>

                <span className="project-status">{project.status}</span>

                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                  className="project-link"
                >
                  View GitHub <ArrowUpRight size={15} />
                </a>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* EDUCATION */}

      <section className="section education-section" id="education">
        <div className="section-label">04 / EDUCATION</div>

        <p className="eyebrow">MY ACADEMIC JOURNEY</p>

        <h2>
          Building my <span>foundation.</span>
        </h2>

        <div className="education-card">
          <div className="education-year">2023 — PRESENT</div>

          <div>
            <h3>Bachelor of Engineering</h3>

            <p>Artificial Intelligence & Data Science</p>

            <p className="education-college">
              Datta Meghe College of Engineering, Airoli
            </p>

            <p className="education-description">
              Currently pursuing engineering studies with a focus on
              artificial intelligence, data science and software
              development.
            </p>
          </div>

          <span className="education-badge">UNDERGRADUATE</span>
        </div>
      </section>

      {/* CERTIFICATES */}

      <section className="section certificates-section" id="certificates">
        <div className="section-label">05 / KNOWLEDGE ARCHIVE</div>

        <p className="eyebrow">CERTIFICATIONS & LEARNING</p>

        <h2>
          Learning never <span>stops.</span>
        </h2>

        <p className="section-description">
          Courses, certificates and workshops reflecting my continuous
          learning across software development, AI, cloud and analytics.
        </p>

        <div className="certificates-grid">
          {certificates.map((certificate) => (
            <motion.article
              className="certificate-card"
              key={certificate.number}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="certificate-top">
                <span>{certificate.number} / CREDENTIAL</span>
                <Award size={19} />
              </div>

              <div className="certificate-icon">
                <Briefcase size={27} />
              </div>

              <span className="certificate-category">
                {certificate.category}
              </span>

              <h3>{certificate.title}</h3>

              <p className="certificate-provider">
                {certificate.provider}
              </p>

              <span className="certificate-status">
                {certificate.status}
              </span>
            </motion.article>
          ))}
        </div>
      </section>

      {/* CAREER INTERESTS */}

      <section className="section interests-section" id="interests">
        <div className="section-label">06 / WHAT DRIVES ME</div>

        <p className="eyebrow">AREAS OF INTEREST</p>

        <h2>
          Exploring the <span>possibilities.</span>
        </h2>

        <p className="section-description">
          Fields I am interested in learning, contributing to and
          developing my career around.
        </p>

        <div className="interests-grid">
          {interests.map((interest, index) => (
            <motion.div
              key={interest}
              className="interest-card"
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.04 }}
            >
              <Sparkles size={16} />
              {interest}
              <ArrowUpRight size={15} />
            </motion.div>
          ))}
        </div>
      </section>

      {/* CONTACT */}

      <section className="contact-section" id="contact">
        <div className="section-label">07 / TRANSMISSION OPEN</div>

        <Sparkles className="contact-sparkle" size={28} />

        <p className="eyebrow">HAVE AN IDEA?</p>

        <h2>
          Let's build
          <br />
          <span>something amazing.</span>
        </h2>

        <p className="contact-description">
          Open to internship opportunities, collaborations, interesting
          projects and conversations about technology.
        </p>

        <div className="contact-links">
          <a
            href="mailto:satishpatilfamily.1979@gmail.com"
            className="primary-button"
          >
            <Mail size={17} /> Email me
          </a>

          <a
            href="https://www.linkedin.com/in/satish-patil-6b555a330/"
            target="_blank"
            rel="noreferrer"
            className="social-link"
          >
            <Briefcase size={19} /> LinkedIn
          </a>

          <a
            href="https://github.com/Satishpatil2006"
            target="_blank"
            rel="noreferrer"
            className="social-link"
          >
            <Code2 size={19} /> GitHub
          </a>
        </div>
      </section>

      {/* FOOTER */}

      <footer className="footer">
        <a href="#home" className="brand">
          SATISH<span>.</span>
        </a>

        <p>DESIGNED IN THE PRESENT. BUILDING FOR THE FUTURE.</p>

        <span>© 2026 SATISH PATIL</span>
      </footer>
    </main>
  );
}
