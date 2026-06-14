import React, { useState, useEffect } from 'react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  Phone, 
  MapPin, 
  Menu, 
  X, 
  ExternalLink, 
  Briefcase, 
  GraduationCap, 
  Terminal, 
  BookOpen, 
  Plane, 
  Code,
  Send,
  CheckCircle,
  AlertCircle
} from 'lucide-react';

// Resolve static asset path in a Vite-friendly way
const profile = new URL('./assets/profile.jpg', import.meta.url).href;

function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  
  // Contact Form State
  const [formData, setFormData] = useState({ name: '', message: '' });
  const [formLoading, setFormLoading] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);
  const [formError, setFormError] = useState(null);

  // Monitor scroll for header background styling
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setFormLoading(true);
    setFormError(null);
    setFormSuccess(false);

    // Validate required fields
    if (!formData.name || !formData.message) {
      setFormError('Please fill in name and message before sending.');
      setFormLoading(false);
      return;
    }

    try {
      const subject = `Contact from ${formData.name}`;
      const body = formData.message;
      // Open Gmail compose with pre-filled message
      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=deeptika.d@somaiya.edu&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      window.open(gmailUrl, '_blank');

      setFormSuccess(true);
      // keep form contents so user can see what they sent; do not clear automatically
    } catch (err) {
      console.error('Gmail open error:', err);
      setFormError('Could not open Gmail. Please try again or email deeptika.d@somaiya.edu manually.');
    } finally {
      setFormLoading(false);
    }
  };

  return (
    <div>
      {/* Navigation */}
      <nav className={`navbar ${scrolled ? 'navbar-scrolled' : ''}`}>
        <div className="container">
          <a href="#home" className="nav-logo">DD</a>
          
          <ul className={`nav-links ${mobileMenuOpen ? 'nav-links-active' : ''}`}>
            <li><a href="#home" onClick={() => setMobileMenuOpen(false)}>Home</a></li>
            <li><a href="#about" onClick={() => setMobileMenuOpen(false)}>Skills & Education</a></li>
            <li><a href="#projects" onClick={() => setMobileMenuOpen(false)}>Projects</a></li>
            <li><a href="#experience" onClick={() => setMobileMenuOpen(false)}>Experience</a></li>
            <li><a href="#contact" onClick={() => setMobileMenuOpen(false)}>Contact</a></li>
          </ul>

          <button 
            className="mobile-menu-btn" 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="container">
          <div className="hero-grid">
            <div className="hero-content">
              <p className="hero-subtitle">Welcome to my space</p>
              <h1>Hi, I'm <span>Deeptika Dubey</span></h1>
              <p className="hero-desc">
                A passionate Information Technology undergraduate and aspiring software engineer focused on building robust backend systems, intelligent data solutions, and responsive web applications. Deeply interested in software development and continuous learning, I thrive in collaborative environments where I can solve real-world problems.
              </p>
                <div className="hero-btns">
                  <a href="#contact" className="btn btn-primary">Get in Touch <Send size={16} /></a>
                  <a href="#projects" className="btn btn-secondary">View Projects <Code size={16} /></a>
                </div>
              <div className="hero-socials">
                <a href="https://www.linkedin.com/in/deeptika-dubey-aab298399/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
                  <Linkedin size={22} />
                </a>
                <a href="mailto:deeptika.d@somaiya.edu" aria-label="Email">
                  <Mail size={22} />
                </a>
              </div>
            </div>
            
            <div className="hero-graphic">
              <div className="hero-circle-outline"></div>
              <div className="hero-circle-fill">
                <img src={profile} alt="Profile" className="hero-profile" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About & Skills Section */}
      <section id="about">
        <div className="container">
          <div className="section-header">
            <h2>Skills & Education</h2>
            <p>My academic foundation and technical expertise</p>
          </div>
          
          <div className="about-grid">
            <div className="skills-container">
              <h3>Skills</h3>
              
              <div className="skill-category">
                <h4>Programming Languages</h4>
                <div className="skill-tags">
                  <span className="skill-badge"><Terminal size={14} /> C++</span>
                  <span className="skill-badge"><Terminal size={14} /> Python</span>
                  <span className="skill-badge"><Terminal size={14} /> SQL</span>
                  <span className="skill-badge"><Terminal size={14} /> Java</span>
                  <span className="skill-badge"><Terminal size={14} /> C</span>
                </div>
              </div>

              <div className="skill-category">
                <h4>Web Development</h4>
                <div className="skill-tags">
                  <span className="skill-badge"><Code size={14} /> HTML5 & CSS3</span>
                  <span className="skill-badge"><Code size={14} /> JavaScript (ES6)</span>
                  <span className="skill-badge"><Code size={14} /> React</span>
                  <span className="skill-badge"><Code size={14} /> Node.js</span>
                </div>
              </div>

              <div className="skill-category">
                <h4>Libraries & Data Science</h4>
                <div className="skill-tags">
                  <span className="skill-badge"><BookOpen size={14} /> NumPy</span>
                  <span className="skill-badge"><BookOpen size={14} /> Pandas</span>
                </div>
              </div>

              <div className="skill-category">
                <h4>Core Concepts & Focus Areas</h4>
                <div className="skill-tags">
                  <span className="skill-badge">Data Structures & Algorithms (DSA)</span>
                  <span className="skill-badge">Object-Oriented Programming (OOP)</span>
                  <span className="skill-badge">Backend APIs & Databases</span>
                  <span className="skill-badge">Artificial Intelligence & ML</span>
                </div>
              </div>
            </div>

            <div className="about-info">
              <h3>Education</h3>
              <div className="education-card">
                <div className="edu-header">
                  <div>
                    <div className="edu-degree">Bachelor of Technology in Information Technology</div>
                    <div className="edu-school">KJ Somaiya College of Engineering</div>
                  </div>
                  <span className="edu-date">2025 - Expected 2029</span>
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Mumbai, India</p>
              </div>
              <div className="education-card">
                <div className="edu-header">
                  <div>
                    <div className="edu-degree">Senior Secondary School</div>
                    <div className="edu-school">Atomic Energy Central School</div>
                  </div>
                  <span className="edu-date">2023 - 2025</span>
                </div>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Kakrapar, India</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects">
        <div className="container">
          <div className="section-header">
            <h2>Projects</h2>
            <p>Some projects I made while learning and experimenting</p>
          </div>

          <div className="projects-grid">
            {/* Project 1 */}
            <div className="project-card">
              <div className="project-header">
                <div className="project-icon">
                  <Code size={24} />
                </div>
                <div className="project-links">
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub Repository">
                    <Github size={20} />
                  </a>
                </div>
              </div>
              <div className="project-body">
                <h3>Personal Portfolio Website</h3>
                <p>
                  Built a clean portfolio site to showcase skills, projects, and a contact workflow that opens Gmail directly. The site pairs React and CSS with basic Node.js tooling and Git for version control.
                </p>
              </div>
              <div className="project-footer">
                <div className="project-tech">
                  <span className="tech-tag">React</span>
                  <span className="tech-tag">CSS3</span>
                  <span className="tech-tag">Node.js</span>
                  <span className="tech-tag">Git</span>
                </div>
              </div>
            </div>

            {/* Project 2 */}
            <div className="project-card">
              <div className="project-header">
                <div className="project-icon">
                  <BookOpen size={24} />
                </div>
                <div className="project-links">
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub Repository">
                    <Github size={20} />
                  </a>
                </div>
              </div>
              <div className="project-body">
                <h3>AI Assistance</h3>
                <p>
                  Created a helpful AI assistant prototype to organize notes, answer questions, and make study sessions smoother. It combines simple data handling with natural language features so the experience feels practical and easy to use.
                </p>
              </div>
              <div className="project-footer">
                <div className="project-tech">
                  <span className="tech-tag">Python</span>
                  <span className="tech-tag">Pandas</span>
                  <span className="tech-tag">AI</span>
                  <span className="tech-tag">Text Processing</span>
                </div>
              </div>
            </div>

            {/* Project 3 */}
            <div className="project-card">
              <div className="project-header">
                <div className="project-icon">
                  <Plane size={24} />
                </div>
                <div className="project-links">
                  <a href="https://github.com" target="_blank" rel="noopener noreferrer" aria-label="GitHub Repository">
                    <Github size={20} />
                  </a>
                </div>
              </div>
              <div className="project-body">
                <h3>Plane Ticket Booking System</h3>
                <p>
                  Built a flight booking system that manages reservations, passenger profiles, and seat selection. It focuses on practical user flows while keeping the data model clear and easy to maintain.
                </p>
              </div>
              <div className="project-footer">
                <div className="project-tech">
                  <span className="tech-tag">Python</span>
                  <span className="tech-tag">SQL</span>
                  <span className="tech-tag">Relational DB</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience">
        <div className="container">
          <div className="section-header">
            <h2>Experience</h2>
            <p>Beyond The Classes</p>
          </div>

          <div className="experience-card">
            <div className="experience-card-left">
              <Briefcase size={28} />
            </div>
            <div className="experience-card-right">
              <span className="experience-date">July 2025 – May 2026</span>
              <h3>Alumni Cell Creative Team</h3>
              <p className="experience-tagline">
                A casual mix of design, events, and side-project curiosity that keeps things interesting.
              </p>
              <ul className="experience-list">
                <li>Worked on creative design assets for campus events and alumni outreach.</li>
                <li>Helped plan and run Alumni Cell activities with practical, easy-going energy.</li>
                <li>Kept learning new tools by building small side projects alongside college work.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact">
        <div className="container">
          <div className="section-header">
            <h2>Get In Touch</h2>
            <p>Let's collaborate or discuss software opportunities!</p>
          </div>

          <div className="contact-grid">
            <div className="contact-info">
              <div className="contact-card">
                <div className="contact-card-icon">
                  <Mail size={20} />
                </div>
                <div className="contact-card-details">
                  <h4>Email</h4>
                  <a href="mailto:deeptika.d@somaiya.edu">deeptika.d@somaiya.edu</a>
                </div>
              </div>

              <div className="contact-card">
                <div className="contact-card-icon">
                  <MapPin size={20} />
                </div>
                <div className="contact-card-details">
                  <h4>Location</h4>
                  <p>Mumbai, India</p>
                </div>
              </div>
            </div>

            <div className="contact-form-container">
              <form onSubmit={handleFormSubmit}>
                <div className="form-group">
                  <label htmlFor="name">Full Name</label>
                  <input 
                    type="text" 
                    id="name" 
                    name="name" 
                    className="form-control" 
                    placeholder="Enter your name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required 
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message">Your Message</label>
                  <textarea 
                    id="message" 
                    name="message" 
                    className="form-control" 
                    placeholder="Tell me about your project or query..."
                    value={formData.message}
                    onChange={handleInputChange}
                    required
                  ></textarea>
                </div>

                <button 
                  type="submit" 
                  className="btn btn-primary" 
                  style={{ width: '100%', justifyContent: 'center' }}
                  disabled={formLoading}
                >
                  {formLoading ? 'Sending message...' : 'Send Message'} <Send size={16} />
                </button>

                {formSuccess && (
                  <div className="form-message form-message-success">
                    <CheckCircle size={18} />
                    <span>Your message will open in Gmail. Complete and send the email to reach out!</span>
                  </div>
                )}

                {formError && (
                  <div className="form-message form-message-error">
                    <AlertCircle size={18} />
                    <span>{formError}</span>
                  </div>
                )}
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <h3>Deeptika Dubey</h3>
          <p>Aspiring Software Engineer & IT Undergraduate</p>
          <div className="footer-socials">
            <a href="https://www.linkedin.com/in/deeptika-dubey-aab298399/" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Linkedin size={20} />
            </a>
            <a href="mailto:deeptika.d@somaiya.edu" aria-label="Email">
              <Mail size={20} />
            </a>
          </div>
          <div className="footer-copy">
            <p>&copy; {new Date().getFullYear()} Deeptika Dubey. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
