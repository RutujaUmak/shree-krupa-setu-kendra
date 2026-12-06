
import React, { useState } from "react";
import {
  Landmark, FileText, CreditCard, GraduationCap,
  IdCard, Briefcase, Search, ArrowRight, Menu,
  Phone, MessageCircle, Clock, ShieldCheck,
  CheckCircle2, MapPin, Languages
} from "lucide-react";
import "./styles.css";

const services = [
  { icon: FileText, title: "Government Certificates", desc: "Apply for important government certificates.", tag: "Popular" },
  { icon: IdCard, title: "PAN & Aadhaar Assistance", desc: "Get assistance with identity-related services.", tag: "Popular" },
  { icon: GraduationCap, title: "Education Services", desc: "Online admission, scholarship and exam forms.", tag: "Education" },
  { icon: CreditCard, title: "Bill Payments", desc: "Electricity, water and other bill payment assistance.", tag: "Payments" },
  { icon: Briefcase, title: "Online Applications", desc: "Government job and recruitment applications.", tag: "Career" },
  { icon: Landmark, title: "Digital Government Services", desc: "Access various online public services.", tag: "Digital" }
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [applicationId, setApplicationId] = useState("");
  const [language, setLanguage] = useState("EN");

  const filteredServices = services.filter(service =>
    service.title.toLowerCase().includes(search.toLowerCase())
  );

  const whatsapp = "https://wa.me/917507758719";

  function trackApplication(e) {
    e.preventDefault();
    if (!applicationId.trim()) {
      alert("Please enter your application ID.");
      return;
    }
    alert("Application tracking will be available after connecting your Supabase database.");
  }

  return (
    <div className="website">
      <div className="topbar">
        <span><Clock size={14} /> Professional Digital Services</span>
        <span>English | मराठी</span>
      </div>

      <header className="navbar">
        <a href="#home" className="brand">
          <div className="brand-icon"><Landmark size={27} /></div>
          <div>
            <h2>Shree Krupa</h2>
            <p>SETU KENDRA</p>
          </div>
        </a>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
          <Menu />
        </button>

        <nav className={menuOpen ? "nav-links open" : "nav-links"}>
          <a href="#home" onClick={() => setMenuOpen(false)}>Home</a>
          <a href="#services" onClick={() => setMenuOpen(false)}>Services</a>
          <a href="#about" onClick={() => setMenuOpen(false)}>About Us</a>
          <a href="#contact" onClick={() => setMenuOpen(false)}>Contact</a>
          <button className="language-btn" onClick={() => setLanguage(language === "EN" ? "MR" : "EN")}>
            <Languages size={16} /> {language}
          </button>
        </nav>
      </header>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <div className="eyebrow"><ShieldCheck size={16} /> YOUR TRUSTED DIGITAL SERVICE CENTRE</div>
            <h1>Government Services,<br /><span>Made Simple.</span></h1>
            <p className="hero-description">
              Your one-stop destination for online applications, certificates,
              digital services and documentation assistance.
            </p>
            <div className="hero-actions">
              <a href="#services" className="btn-primary">Explore Services <ArrowRight size={18} /></a>
              <a href={whatsapp} target="_blank" rel="noreferrer" className="btn-outline">
                <MessageCircle size={18} /> Contact Us
              </a>
            </div>
            <div className="trust-points">
              <span><CheckCircle2 /> Easy Process</span>
              <span><CheckCircle2 /> Personal Assistance</span>
              <span><CheckCircle2 /> Reliable Support</span>
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-card">
              <div className="visual-top">
                <div className="visual-icon"><Landmark size={30} /></div>
                <span className="online-dot">● Online Services</span>
              </div>
              <h3>Your Digital<br />Service Partner</h3>
              <p>Making everyday government services easier and more accessible.</p>
              <div className="visual-bottom">
                <div><strong>Simple</strong><small>Applications</small></div>
                <div><strong>Helpful</strong><small>Assistance</small></div>
                <div><strong>Easy</strong><small>Tracking</small></div>
              </div>
            </div>
            <div className="floating-icon"><FileText size={28} /></div>
            <div className="floating-icon second"><CreditCard size={26} /></div>
          </div>
        </section>

        <section className="features">
          <div><ShieldCheck /><h3>Trusted Assistance</h3><p>Support for your digital service needs.</p></div>
          <div><FileText /><h3>Easy Applications</h3><p>Simple guidance for application processes.</p></div>
          <div><Clock /><h3>Time Saving</h3><p>Convenient service at one place.</p></div>
        </section>

        <section className="services-section section" id="services">
          <div className="section-heading">
            <div>
              <span className="section-label">WHAT WE OFFER</span>
              <h2>Explore Our Services</h2>
              <p>Find the digital service you need.</p>
            </div>
            <div className="search-box">
              <Search size={19} />
              <input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search services..." />
            </div>
          </div>

          <div className="services-grid">
            {filteredServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <article className="service-card" key={index}>
                  <div className="service-icon"><Icon size={25} /></div>
                  <span className="service-tag">{service.tag}</span>
                  <h3>{service.title}</h3>
                  <p>{service.desc}</p>
                  <a href={whatsapp} target="_blank" rel="noreferrer">Enquire now <ArrowRight size={16} /></a>
                </article>
              );
            })}
            {filteredServices.length === 0 && <p>No matching services found.</p>}
          </div>
        </section>

        <section className="tracking-section section">
          <div className="tracking-info">
            <span className="section-label">APPLICATION UPDATES</span>
            <h2>Track Your Application</h2>
            <p>Keep track of your service request. Enter your application ID to get assistance with its current status.</p>
            <div className="tracking-benefit"><CheckCircle2 /> Convenient status enquiries</div>
            <div className="tracking-benefit"><CheckCircle2 /> Personal support when needed</div>
          </div>
          <form className="tracking-card" onSubmit={trackApplication}>
            <div className="tracking-icon"><FileText size={26} /></div>
            <h3>Application Status</h3>
            <p>Enter your application reference number below.</p>
            <label htmlFor="applicationId">Application ID</label>
            <input id="applicationId" value={applicationId} onChange={e => setApplicationId(e.target.value)} placeholder="e.g. SKK-2026-001" />
            <button type="submit" className="btn-primary full">Check Status <ArrowRight size={18} /></button>
            <small>Need help? Contact our service centre.</small>
          </form>
        </section>

        <section className="about-section section" id="about">
          <div className="about-symbol"><Landmark size={65} /></div>
          <div>
            <span className="section-label">ABOUT OUR CENTRE</span>
            <h2>Your Local Digital Service Partner</h2>
            <p>Shree Krupa Setu Kendra aims to make digital and government services easier to access. We provide assistance with online forms, documentation and digital applications.</p>
            <a href={whatsapp} target="_blank" rel="noreferrer" className="text-link">Talk to our team <ArrowRight size={17} /></a>
          </div>
        </section>

        <section className="contact-section section" id="contact">
          <div>
            <span className="section-label">WE ARE HERE TO HELP</span>
            <h2>Need Assistance?</h2>
            <p>Connect with Shree Krupa Setu Kendra for service enquiries and support.</p>
          </div>
          <div className="contact-actions">
            <a href="tel:7507758719" className="contact-btn"><Phone /> Call Us <strong>7507758719</strong></a>
            <a href={whatsapp} target="_blank" rel="noreferrer" className="contact-btn whatsapp"><MessageCircle /> WhatsApp Us <strong>Chat now</strong></a>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer-brand">
          <div className="brand">
            <div className="brand-icon"><Landmark /></div>
            <div><h2>Shree Krupa</h2><p>SETU KENDRA</p></div>
          </div>
          <p>Your trusted partner for digital services and online application assistance.</p>
        </div>
        <div className="footer-links">
          <h4>Quick Links</h4>
          <a href="#home">Home</a>
          <a href="#services">Services</a>
          <a href="#about">About Us</a>
          <a href="#contact">Contact</a>
        </div>
        <div className="footer-links">
          <h4>Contact</h4>
          <p><Phone size={15} /> 7507758719</p>
          <p><MapPin size={15} /> Address to be updated</p>
        </div>
        <div className="copyright">© {new Date().getFullYear()} Shree Krupa Setu Kendra. All rights reserved.</div>
      </footer>

      <a href={whatsapp} className="whatsapp-float" target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp">
        <MessageCircle size={25} />
      </a>
    </div>
  );
}
