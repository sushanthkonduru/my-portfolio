import React, { useEffect, useState } from 'react';
import { 
  Mail, 
  ExternalLink, 
  Code2, 
  Award, 
  Briefcase, 
  BookOpen, 
  User, 
  Phone,
  ChevronRight,
  Monitor
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import './App.css'; // Will be empty or specific styles

function App() {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate-fade-in');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.1 });

    document.querySelectorAll('.scroll-animate').forEach((el) => {
      observer.observe(el);
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  return (
    <div className="portfolio">
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="container flex-between">
          <a href="#" className="logo hero-gradient-text">SK.</a>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#education">Education</a>
            <a href="#experience">Experience</a>
            <a href="#projects">Projects</a>
            <a href="#skills">Skills</a>
          </div>
        </div>
      </nav>

      <main>
        <section id="hero" className="hero-section container flex-center scroll-animate">
          <div className="hero-content">
            <h2 className="greeting">Hello, I'm</h2>
            <h1 className="hero-title hero-gradient-text">Sushanth Konduru</h1>
            <h3 className="hero-subtitle">Full Stack Developer & CSE Undergrad</h3>
            <p className="hero-description">
              Passionate about building scalable web applications, mastering data structures, and designing seamless user experiences.
            </p>
            <div className="hero-cta">
              <a href="#projects" className="btn-primary">View Projects</a>
              <a href="mailto:sushanthkonduru243@gmail.com" className="btn-secondary">Contact Me</a>
            </div>
            <div className="social-links">
              <a href="https://github.com/sushanthkonduru" target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub size={24}/></a>
              <a href="https://www.linkedin.com/in/sushanth-konduru-989886310/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin size={24}/></a>
              <a href="https://www.codechef.com/users/sus_2410080078" target="_blank" rel="noreferrer" aria-label="CodeChef" className="codechef-icon">
                 <Code2 />
              </a>
            </div>
          </div>
        </section>

        <section id="about" className="section container scroll-animate">
          <h2 className="section-title"><User className="inline-icon"/> About Me</h2>
          <div className="glass-panel about-panel">
            <p>
              I am a driven B.Tech student in Computer Science Engineering (AIDS) at K L University, maintaining a strong CGPA of 9.27. 
              My journey in tech is fueled by a passion for backend logic, full-stack development, and creating robust architectures. 
              With a solid foundation in Python, Java, and modern web frameworks like Django and React, I am constantly building, 
              learning, and optimizing.
            </p>
            <div className="contact-info mt-4">
              <div className="contact-item"><Mail size={18}/> sushanthkonduru243@gmail.com</div>
              <div className="contact-item"><Phone size={18}/> +91 9030253734</div>
            </div>
          </div>
        </section>

        <section id="education" className="section container scroll-animate">
          <h2 className="section-title"><BookOpen className="inline-icon"/> Education</h2>
          <div className="timeline">
            <div className="timeline-item glass-panel">
              <div className="timeline-dot"></div>
              <h3>B.Tech in Computer Science Engineering (AIDS)</h3>
              <h4 className="institution">Koneru Lakshmaiah Education Foundation (K L University), Hyderabad</h4>
              <p className="date">2023 – Present | CGPA: 9.27</p>
            </div>
            <div className="timeline-item glass-panel">
              <div className="timeline-dot"></div>
              <h3>Intermediate (MPC)</h3>
              <h4 className="institution">Sri Medha V Junior College, Telangana</h4>
              <p className="date">March 2024 | Total: 895 / 1000</p>
            </div>
            <div className="timeline-item glass-panel">
              <div className="timeline-dot"></div>
              <h3>Secondary School Certificate (Class X)</h3>
              <h4 className="institution">Narayana Concept School, Meerpet, Telangana</h4>
              <p className="date">May 2022 | CGPA: 8.8</p>
            </div>
          </div>
        </section>

        <section id="experience" className="section container scroll-animate">
          <h2 className="section-title"><Briefcase className="inline-icon"/> Experience</h2>
          <div className="glass-panel experience-card">
            <div className="flex-between exp-header">
              <h3>Full Stack Developer <span className="exp-type">(Academic & Personal Projects)</span></h3>
              <span className="date badge">2024 – Present</span>
            </div>
            <ul className="styled-list mt-4">
              <li><ChevronRight size={16} className="list-icon"/> Developed Django-based web applications focusing on backend logic, authentication, and database design.</li>
              <li><ChevronRight size={16} className="list-icon"/> Created reusable project structures and followed best practices for scalable web development.</li>
              <li><ChevronRight size={16} className="list-icon"/> Used GitHub for version control, documentation, and collaborative development.</li>
            </ul>
          </div>
        </section>

        <section id="projects" className="section container scroll-animate">
          <h2 className="section-title"><Monitor className="inline-icon"/> Projects</h2>
          <div className="grid-2">
            <div className="glass-panel project-card">
              <div className="project-header">
                <h3>y24aidstest</h3>
                <div className="project-links">
                  <a href="https://github.com/sushanthkonduru" target="_blank" rel="noreferrer"><FaGithub size={20}/></a>
                </div>
              </div>
              <p className="project-subtitle">Django Academic Web Application</p>
              <ul className="styled-list mt-3">
                <li><ChevronRight size={16} className="list-icon"/> Built a Django-based web application to test academic workflows and backend logic.</li>
                <li><ChevronRight size={16} className="list-icon"/> Implemented database models, views, templates, and authentication using Python, Django, SQLite.</li>
                <li><ChevronRight size={16} className="list-icon"/> Designed CRUD operations for managing academic records with admin panel configuration.</li>
              </ul>
              <div className="tech-stack mt-4">
                <span>Python</span><span>Django</span><span>SQLite</span><span>HTML/CSS</span>
              </div>
            </div>

            <div className="glass-panel project-card">
              <div className="project-header">
                <h3>djangofolder</h3>
                <div className="project-links">
                  <a href="https://github.com/sushanthkonduru" target="_blank" rel="noreferrer"><FaGithub size={20}/></a>
                </div>
              </div>
              <p className="project-subtitle">Full Stack Django Practice Project</p>
              <ul className="styled-list mt-3">
                <li><ChevronRight size={16} className="list-icon"/> Created a structured Django project repository for mastering backend development practices.</li>
                <li><ChevronRight size={16} className="list-icon"/> Implemented form handling, routing, and template rendering.</li>
                <li><ChevronRight size={16} className="list-icon"/> Focused on clean architecture and deployment-ready project setup.</li>
              </ul>
              <div className="tech-stack mt-4">
                <span>Django</span><span>HTML</span><span>CSS</span><span>Architecture</span>
              </div>
            </div>
          </div>
        </section>

        <section id="skills" className="section container scroll-animate">
          <h2 className="section-title"><Code2 className="inline-icon"/> Technical Skills</h2>
          <div className="grid-3">
            <div className="glass-panel skill-category">
              <h3>Languages</h3>
              <div className="skill-tags">
                <span>Java</span><span>C</span><span>C++</span><span>Python</span><span>JavaScript</span><span>HTML</span><span>CSS</span>
              </div>
            </div>
            <div className="glass-panel skill-category">
              <h3>Frameworks</h3>
              <div className="skill-tags">
                <span>Django</span><span>React.js</span>
              </div>
            </div>
            <div className="glass-panel skill-category">
              <h3>Core Concepts</h3>
              <div className="skill-tags">
                <span>Data Structures</span><span>OOP</span><span>DBMS</span><span>Operating Systems</span>
              </div>
            </div>
            <div className="glass-panel skill-category">
              <h3>Tools</h3>
              <div className="skill-tags">
                <span>Git/GitHub</span><span>VS Code</span><span>Figma</span><span>Canva</span><span>Premiere Pro</span>
              </div>
            </div>
            <div className="glass-panel skill-category" style={{ gridColumn: '1 / -1' }}>
              <h3>Soft Skills</h3>
              <div className="skill-tags">
                <span>Problem Solving</span><span>Leadership</span><span>Teamwork</span><span>Communication</span>
              </div>
            </div>
          </div>
        </section>

        <section id="achievements" className="section container scroll-animate">
          <h2 className="section-title"><Award className="inline-icon"/> Achievements & Certifications</h2>
          <div className="grid-2">
            <div className="glass-panel achievement-card">
              <h3>🏆 Key Milestones</h3>
              <ul className="styled-list mt-4">
                <li><ChevronRight size={16} className="list-icon"/> Built and deployed 10+ web and ML projects.</li>
                <li><ChevronRight size={16} className="list-icon"/> Completed 20+ mini-projects across Web Development and Data Structures.</li>
                <li><ChevronRight size={16} className="list-icon"/> Designed multiple responsive UI layouts using Figma and Canva.</li>
                <li><ChevronRight size={16} className="list-icon"/> CodeChef Rating: <strong>500+</strong></li>
              </ul>
            </div>
            <div className="glass-panel achievement-card">
              <h3>📜 Certifications</h3>
              <ul className="styled-list mt-4">
                <li><ChevronRight size={16} className="list-icon"/> MongoDB Associate Developer</li>
                <li><ChevronRight size={16} className="list-icon"/> Automation Certification</li>
                <li><ChevronRight size={16} className="list-icon"/> Operating System Certification</li>
                <li><ChevronRight size={16} className="list-icon"/> Java Certification</li>
              </ul>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="container flex-center flex-column">
          <h2 className="hero-gradient-text">Sushanth Konduru</h2>
          <p>Building scalable solutions and modern web experiences.</p>
          <div className="social-links mt-4">
            <a href="https://github.com/sushanthkonduru" target="_blank" rel="noreferrer"><FaGithub size={24}/></a>
            <a href="https://www.linkedin.com/in/sushanth-konduru-989886310/" target="_blank" rel="noreferrer"><FaLinkedin size={24}/></a>
            <a href="https://www.codechef.com/users/sus_2410080078" target="_blank" rel="noreferrer"><Code2 /></a>
            <a href="mailto:sushanthkonduru243@gmail.com"><Mail /></a>
          </div>
          <div className="copyright mt-4">
            &copy; {new Date().getFullYear()} Sushanth Konduru. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
