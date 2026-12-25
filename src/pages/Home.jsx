import { useState } from 'react';
import './Home.css';
import { motion } from 'framer-motion';
import ApperIcon from '@/components/ApperIcon';

const navItems = [
  { label: 'About', href: '#about' },
  { label: 'Expertise', href: '#expertise' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
];

const skills = [
  { title: 'Python Development', detail: 'Programming, automation and applied AI workflows', icon: 'Code2' },
  { title: 'Cybersecurity', detail: 'Vulnerability assessment, network scanning and hardening', icon: 'ShieldCheck' },
  { title: 'Artificial Intelligence', detail: 'Machine learning concepts and data-driven solutions', icon: 'BrainCircuit' },
  { title: 'Internet of Things', detail: 'Connected devices, Arduino and embedded prototyping', icon: 'Cpu' },
  { title: 'Event Management', detail: 'Coordination, logistics, crew and on-ground execution', icon: 'CalendarDays' },
  { title: 'Creative Production', detail: 'Visual storytelling, video editing and presentation', icon: 'Clapperboard' },
];

const projects = [
  {
    number: '01',
    category: 'CYBERSECURITY',
    title: 'Cybersecurity Vulnerability Assessment',
    description: 'A hands-on security assessment workflow focused on identifying exposed services, reviewing vulnerabilities and documenting practical hardening recommendations.',
    stack: ['Kali Linux', 'Nmap', 'OpenVAS', 'Linux'],
    icon: 'ScanSearch',
    link: 'https://github.com/AmritKalmane20/Internship-Project-3',
    linkLabel: 'View project repository',
  },
  {
    number: '02',
    category: 'INTERNET OF THINGS',
    title: 'IoT Door Lock Security System',
    description: 'A connected access-control concept combining microcontroller hardware and cloud services to explore remote monitoring and smart locking.',
    stack: ['ESP8266', 'Firebase', 'IoT', 'Python'],
    icon: 'LockKeyhole',
    link: 'https://github.com/AmritKalmane20',
    linkLabel: 'Explore GitHub',
  },
  {
    number: '03',
    category: 'WEB APPLICATION SECURITY',
    title: 'Web Application Security Lab',
    description: 'A practical lab exploring common web application security weaknesses, testing workflows and security observations using intentionally vulnerable environments.',
    stack: ['OWASP Juice Shop', 'DVWA', 'Burp Suite', 'Nmap'],
    icon: 'GlobeLock',
    link: 'https://github.com/AmritKalmane20/Internship-Project-2',
    linkLabel: 'View project repository',
  },
  {
    number: '04',
    category: 'AI & MACHINE LEARNING',
    title: 'Environmental AI',
    description: 'An ongoing Python-based project exploring how machine learning can support environmental data analysis and prediction.',
    stack: ['Python', 'Machine Learning', 'Data Analysis'],
    icon: 'Leaf',
    link: 'https://github.com/AmritKalmane20',
    linkLabel: 'Explore GitHub',
  },
];

const experience = [
  {
    company: 'Navami Events',
    role: 'Event Management',
    detail: 'Supporting the planning and execution of weddings, birthdays, corporate events, business meetings and family celebrations.',
    tags: ['Client coordination', 'Crew management', 'Logistics', 'Event execution'],
  },
  {
    company: 'The Shubh Events',
    role: 'Event Operations',
    detail: 'Event-industry experience supporting coordinated event delivery, setup planning and on-ground operations.',
    tags: ['Operations', 'Vendor coordination', 'Setup management'],
  },
  {
    company: 'Ayami Events',
    role: 'Event Operations',
    detail: 'Experience contributing to event preparation, team coordination and execution across event requirements.',
    tags: ['Team coordination', 'Event support', 'Logistics'],
  },
  {
    company: 'Jasan Events',
    role: 'Event Operations',
    detail: 'Hands-on event support with a focus on smooth coordination and dependable on-site execution.',
    tags: ['Event support', 'On-site coordination'],
  },
];

const credentials = [
  { title: 'Top 10 Finalist', issuer: 'Smart India Hackathon 2024', icon: 'Trophy' },
  { title: 'Python with AI', issuer: 'KEONICS Hubballi', icon: 'BrainCircuit' },
  { title: 'IoT Security', issuer: 'Cisco', icon: 'ShieldCheck' },
  { title: 'Certified Python Developer', issuer: 'Coursera', icon: 'Code2' },
];

function SectionHeading({ eyebrow, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function ArrowLink({ href, children, external = false }) {
  return (
    <a className="arrow-link" href={href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
      {children}
      <ApperIcon name="ArrowUpRight" size={16} />
    </a>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="portfolio-page">
      <header className="site-header">
        <a className="wordmark" href="#home" aria-label="Amrit Kalmane home">AK<span>.</span></a>
        <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href} onClick={() => setMenuOpen(false)}>{item.label}</a>
          ))}
        </nav>
        <a className="header-cta" href="mailto:amritakalmane@gmail.com">
          Let&apos;s talk <ApperIcon name="ArrowUpRight" size={15} />
        </a>
        <button className="menu-toggle" type="button" aria-label="Toggle navigation" aria-expanded={menuOpen} onClick={() => setMenuOpen((open) => !open)}>
          <ApperIcon name={menuOpen ? 'X' : 'Menu'} size={22} />
        </button>
      </header>

      <section className="hero-section" id="home">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-glow hero-glow-one" aria-hidden="true" />
        <div className="hero-glow hero-glow-two" aria-hidden="true" />
        <div className="hero-content">
          <motion.div className="availability" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <span className="availability-dot" />
            OPEN TO OPPORTUNITIES & COLLABORATIONS
          </motion.div>
          <motion.p className="hero-kicker" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08, duration: 0.6 }}>
            TECHNOLOGY · SECURITY · CREATIVE EXECUTION
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16, duration: 0.7 }}>
            Ideas into <span>impact.</span>
            <br />
            Details into experiences.
          </motion.h1>
          <motion.p className="hero-description" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.7 }}>
            I&apos;m Amrit A. Kalmane — a technology and creative professional interested in building useful digital solutions, exploring cybersecurity and delivering well-coordinated experiences.
          </motion.p>
          <motion.div className="hero-actions" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.34, duration: 0.7 }}>
            <a className="button button-primary" href="#projects">Explore my work <ApperIcon name="ArrowUpRight" size={17} /></a>
            <a className="button button-quiet" href="mailto:amritakalmane@gmail.com">Get in touch <ApperIcon name="Mail" size={16} /></a>
          </motion.div>
          <motion.div className="hero-meta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.8 }}>
            <span><ApperIcon name="MapPin" size={15} /> Hubballi, India</span>
            <span className="meta-divider" />
            <span><ApperIcon name="GraduationCap" size={16} /> BCA · Final Year</span>
          </motion.div>
        </div>
        <div className="hero-art" aria-hidden="true">
          <div className="orbit orbit-outer" />
          <div className="orbit orbit-inner" />
          <div className="orbit-core">
            <span>AK</span>
            <small>BUILD / LEARN / CREATE</small>
          </div>
          <div className="orbit-tag tag-tech"><ApperIcon name="Code2" size={16} /> TECH</div>
          <div className="orbit-tag tag-sec"><ApperIcon name="ShieldCheck" size={16} /> SECURITY</div>
          <div className="orbit-tag tag-event"><ApperIcon name="Sparkles" size={16} /> EXPERIENCES</div>
          <div className="orbit-cross cross-one" />
          <div className="orbit-cross cross-two" />
        </div>
        <a className="scroll-cue" href="#about"><span /> SCROLL TO EXPLORE</a>
      </section>

      <section className="intro-strip" id="about">
        <div className="strip-label">A LITTLE ABOUT ME</div>
        <p>
          Curious by nature. Practical by approach. I bring together a foundation in computer applications, a growing interest in security and AI, and hands-on experience coordinating events and creative projects.
        </p>
        <a href="#experience" className="text-link">My journey <ApperIcon name="ArrowDownRight" size={16} /></a>
      </section>

      <section className="content-section expertise-section" id="expertise">
        <SectionHeading
          eyebrow="WHAT I BRING"
          title="A multidisciplinary toolkit."
          description="A combination of technical problem-solving, operational coordination and creative thinking."
        />
        <div className="expertise-grid">
          {skills.map((skill, index) => (
            <motion.article className="expertise-card" key={skill.title} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.06, duration: 0.5 }}>
              <div className="expertise-icon"><ApperIcon name={skill.icon} size={21} /></div>
              <div className="expertise-number">0{index + 1}</div>
              <h3>{skill.title}</h3>
              <p>{skill.detail}</p>
              <span className="card-line" />
            </motion.article>
          ))}
        </div>
      </section>

      <section className="content-section projects-section" id="projects">
        <div className="section-topline">
          <SectionHeading
            eyebrow="SELECTED WORK"
            title="Projects with purpose."
            description="A selection of practical explorations across security, connected systems and applied technology."
          />
          <ArrowLink href="https://github.com/AmritKalmane20" external>All repositories</ArrowLink>
        </div>
        <div className="projects-list">
          {projects.map((project, index) => (
            <motion.article className="project-row" key={project.number} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.5, delay: index * 0.06 }}>
              <div className="project-number">{project.number}</div>
              <div className="project-symbol"><ApperIcon name={project.icon} size={29} /></div>
              <div className="project-main">
                <span className="eyebrow">{project.category}</span>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div className="tag-list">{project.stack.map((tag) => <span key={tag}>{tag}</span>)}</div>
              </div>
              <ArrowLink href={project.link} external>{project.linkLabel}</ArrowLink>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="experience-band" id="experience">
        <div className="experience-inner">
          <div className="experience-intro">
            <span className="eyebrow">BEYOND THE SCREEN</span>
            <h2>Making moments <span>happen.</span></h2>
            <p>Alongside technology, I work in event management — helping bring people, teams, vendors and details together to deliver meaningful occasions.</p>
            <div className="event-services">
              <span>Weddings</span>
              <span>Birthdays</span>
              <span>Corporate events</span>
              <span>Business meetings</span>
              <span>Celebrations</span>
            </div>
            <a className="button button-outline" href="mailto:amritakalmane@gmail.com?subject=Event%20management%20enquiry">Discuss an event <ApperIcon name="ArrowUpRight" size={16} /></a>
          </div>
          <div className="experience-timeline">
            {experience.map((item, index) => (
              <motion.article className="timeline-item" key={item.company} initial={{ opacity: 0, x: 16 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ delay: index * 0.08, duration: 0.5 }}>
                <div className="timeline-marker"><span /></div>
                <div className="timeline-copy">
                  <div className="timeline-top"><h3>{item.company}</h3><span>{item.role}</span></div>
                  <p>{item.detail}</p>
                  <div className="tag-list">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="content-section credentials-section">
        <SectionHeading
          eyebrow="MILESTONES"
          title="Learning, building, improving."
          description="Selected certifications and recognition from my learning journey."
        />
        <div className="credential-grid">
          {credentials.map((item) => (
            <article className="credential-card" key={item.title}>
              <div className="credential-icon"><ApperIcon name={item.icon} size={20} /></div>
              <div><h3>{item.title}</h3><p>{item.issuer}</p></div>
              <ApperIcon name="ArrowUpRight" size={17} className="credential-arrow" />
            </article>
          ))}
        </div>
        <div className="education-line">
          <div className="education-icon"><ApperIcon name="GraduationCap" size={22} /></div>
          <div><span className="eyebrow">EDUCATION</span><h3>Bachelor of Computer Applications (BCA)</h3><p>Final-year student · Karnataka, India</p></div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="contact-orb" aria-hidden="true" />
        <div className="contact-content">
          <span className="eyebrow">HAVE A PROJECT IN MIND?</span>
          <h2>Let&apos;s make something <span>meaningful.</span></h2>
          <p>Whether it&apos;s a technology collaboration, a creative project or an event, I&apos;d be glad to hear what you&apos;re working on.</p>
          <a className="button button-primary contact-button" href="mailto:amritakalmane@gmail.com">Start a conversation <ApperIcon name="ArrowUpRight" size={18} /></a>
          <div className="social-links">
            <a href="mailto:amritakalmane@gmail.com"><ApperIcon name="Mail" size={17} /> Email</a>
            <a href="https://www.linkedin.com/in/amrit-kalmane-345b3b244/" target="_blank" rel="noreferrer"><ApperIcon name="Linkedin" size={17} /> LinkedIn</a>
            <a href="https://github.com/AmritKalmane20" target="_blank" rel="noreferrer"><ApperIcon name="Github" size={17} /> GitHub</a>
          </div>
        </div>
      </section>

      <footer className="site-footer">
        <a className="wordmark" href="#home">AK<span>.</span></a>
        <p>Designed with intent. Built with curiosity.</p>
        <span>© {new Date().getFullYear()} Amrit A. Kalmane</span>
      </footer>
    </main>
  );
}

export const route = {
  path: '/',
  layout: 'public',
  access: 'public',
};

