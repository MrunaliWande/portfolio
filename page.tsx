import { ArrowUpRight, BookOpen, BrainCircuit, BriefcaseBusiness, Mail, MapPin, Phone, GraduationCap, FileText, Linkedin, Github } from "lucide-react";

const skills = ["Data Science", "Machine Learning", "Natural Language Processing", "Python", "Data Analytics", "Research & Technical Writing"];

export default function Home() {
  return (
    <main>
      <nav className="nav container">
        <a className="brand" href="#home">MW<span>.</span></a>
        <div className="navlinks">
          <a href="#about">About</a><a href="#research">Research</a><a href="#experience">Experience</a><a href="#contact">Contact</a>
        </div>
        <a className="nav-cta" href="#contact">Let&apos;s connect <ArrowUpRight size={15}/></a>
      </nav>

      <section className="hero container" id="home">
        <div className="hero-copy">
          <div className="eyebrow"><span className="pulse"/> ACADEMIC PORTFOLIO</div>
          <h1>Curiosity to<br/><em>knowledge.</em></h1>
          <p className="intro">Hello, I&apos;m <strong>Mrunali Wande</strong> — an Assistant Professor passionate about data science, intelligent systems and helping learners turn ideas into meaningful solutions.</p>
          <div className="hero-actions">
            <a className="button primary" href="#research">Explore my research <ArrowUpRight size={17}/></a>
            <a className="text-link" href="#contact">Get in touch <span>↗</span></a>
          </div>
          <div className="hero-meta"><span><MapPin size={15}/> India</span><span><BriefcaseBusiness size={15}/> Assistant Professor</span></div>
        </div>
        <div className="hero-art" aria-label="Abstract academic and data science illustration">
          <div className="art-orbit orbit-one"/><div className="art-orbit orbit-two"/>
          <div className="art-core"><BrainCircuit size={76} strokeWidth={1.15}/></div>
          <div className="float-card card-top"><span className="mini-dot"/> RESEARCH · LEARN · BUILD</div>
          <div className="float-card card-bottom"><BookOpen size={17}/> Ideas into impact</div>
          <div className="art-caption">DATA <span>×</span> DISCOVERY</div>
        </div>
      </section>

      <section className="stats">
        <div className="container stat-grid">
          <div><strong>4<span>+</span></strong><small>Months of teaching experience</small></div>
          <div><strong>M.Tech</strong><small>Data Science</small></div>
          <div><strong>01</strong><small>Featured thesis project</small></div>
          <div><strong>∞</strong><small>Curiosity to keep learning</small></div>
        </div>
      </section>

      <section className="section container" id="about">
        <div className="section-label">01 / ABOUT ME</div>
        <div className="about-grid">
          <h2>Teaching with purpose.<br/><em>Research with curiosity.</em></h2>
          <div className="about-text">
            <p>I am an Assistant Professor with a postgraduate background in Data Science. I enjoy exploring how data, machine learning and natural language processing can address practical problems.</p>
            <p>My academic interests include making technical concepts accessible to students, developing applied projects and continuing to grow as a researcher.</p>
            <div className="skill-list">{skills.map((skill) => <span key={skill}>{skill}</span>)}</div>
          </div>
        </div>
      </section>

      <section className="research-section" id="research">
        <div className="container">
          <div className="section-label">02 / THESIS & RESEARCH</div>
          <div className="research-heading"><h2>Work that asks<br/><em>better questions.</em></h2><p>A featured postgraduate project exploring the use of NLP and machine learning to support smarter recruitment workflows.</p></div>
          <article className="project-card">
            <div className="project-top"><span className="project-type"><BrainCircuit size={15}/> MASTER&apos;S THESIS PROJECT</span><span className="project-year">M.TECH · DATA SCIENCE</span></div>
            <h3>Smart Resume Analysis<br/>&amp; Ranking Using NLP and ML</h3>
            <p className="project-desc">An intelligent resume analysis concept designed to extract relevant information, compare candidate profiles with job descriptions and support resume ranking through natural language processing and machine learning techniques.</p>
            <div className="project-tags"><span>Python</span><span>NLP</span><span>Machine Learning</span><span>TF-IDF</span><span>Sentence-BERT</span><span>Streamlit</span></div>
            <div className="project-bottom"><span><FileText size={16}/> Thesis project overview</span><a href="mailto:mrunaliwande@gmail.com?subject=Thesis%20Project%20Enquiry">Enquire about this project <ArrowUpRight size={16}/></a></div>
          </article>
          <p className="note">This section can be expanded with your thesis abstract, objectives, methodology, results, publication links and downloadable thesis PDF.</p>
        </div>
      </section>

      <section className="section container" id="experience">
        <div className="section-label">03 / EXPERIENCE & EDUCATION</div>
        <div className="timeline">
          <div className="timeline-item"><div className="timeline-date">PRESENT · 4 MONTHS</div><div><h3>Assistant Professor</h3><p className="timeline-place">Raisoni Institute, Amravati</p><p>Teaching and academic engagement, with an interest in connecting foundational concepts to practical applications.</p></div></div>
          <div className="timeline-item"><div className="timeline-date">POSTGRADUATE</div><div><h3>M.Tech in Data Science</h3><p className="timeline-place">Academic qualification</p><p>Postgraduate study focused on data science and applied intelligent technologies.</p></div></div>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="container contact-inner">
          <div><div className="section-label">04 / CONTACT</div><h2>Let&apos;s start a<br/><em>conversation.</em></h2><p>For academic collaboration, thesis discussions, research opportunities or professional enquiries, feel free to reach out.</p></div>
          <div className="contact-card">
            <a href="mailto:mrunaliwande@gmail.com"><Mail size={18}/><span><small>EMAIL</small>mrunaliwande@gmail.com</span><ArrowUpRight size={16}/></a>
            <a href="tel:+918767891071"><Phone size={18}/><span><small>PHONE</small>+91 87678 91071</span><ArrowUpRight size={16}/></a>
            <div className="contact-location"><MapPin size={18}/><span><small>LOCATION</small>India</span></div>
          </div>
        </div>
      </section>
      <footer className="container footer"><a className="brand" href="#home">MW<span>.</span></a><p>© {new Date().getFullYear()} Mrunali Wande. Academic portfolio.</p><a href="#home">Back to top ↑</a></footer>
    </main>
  );
}
