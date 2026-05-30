import React from "react";
import BookingForm from "@/components/BookingForm";
import FaqSection from "@/components/FaqSection";

export default function Home() {
  return (
    <>
      {/* Header */}
      <header className="header">
        <div className="container nav-container">
          <a href="#" className="logo">
            <div className="logo-icon" style={{ fontSize: "0.95rem" }}>AD</div>
            <span>Ahmad Dental</span>
          </a>
          
          <nav className="nav-links">
            <a href="#" className="nav-link">Home</a>
            <a href="#services" className="nav-link">Services</a>
            <a href="#booking" className="nav-link">Book Appointment</a>
            <a href="#faqs" className="nav-link">FAQs</a>
            <a href="#contact" className="nav-link">Contact</a>
          </nav>

          <a href="tel:03334121500" className="btn btn-secondary nav-btn">
            📞 0333 4121500
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <div className="rating-badge">
              <span className="rating-stars">★★★★★</span>
              <span><strong>4.7/5 Rating</strong> (Google Reviews)</span>
            </div>
            
            <h1 className="hero-title">
              Your Journey to a <br />
              <span className="title-gradient">Healthy, Beautiful Smile</span> Starts Here
            </h1>
            
            <p className="hero-desc">
              Experience professional, gentle, and modern dental care at Ahmad Dental Clinic. Conveniently located in Samanabad, Lahore, we offer evening hours to fit your busy schedule.
            </p>
            
            <div className="hero-actions">
              <a href="#booking" className="btn btn-primary">Book Appointment</a>
              <a href="#services" className="btn btn-secondary">Our Services</a>
            </div>

            <div className="hero-stats">
              <div className="stat-item">
                <span className="stat-number">10+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">3,000+</span>
                <span className="stat-label">Happy Patients</span>
              </div>
              <div className="stat-item">
                <span className="stat-number">4.7★</span>
                <span className="stat-label">Patient Rating</span>
              </div>
            </div>
          </div>

          <div className="hero-image-wrapper">
            <div className="hero-bg-shape"></div>
            
            <div className="glass-card">
              <div className="glass-card-header">
                <h3 className="glass-card-title">Ahmad Dental Clinic</h3>
                <p className="glass-card-subtitle">Samanabad Town, Lahore</p>
              </div>
              
              <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
                <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                  <div style={{ color: "#0d9488", fontSize: "1.2rem" }}>⏰</div>
                  <div>
                    <p style={{ fontWeight: 600, fontSize: "0.9rem" }}>Opening Hours</p>
                    <p style={{ fontSize: "0.85rem", color: "#475569" }}>Daily: 05:00 PM - 11:30 PM</p>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                  <div style={{ color: "#0d9488", fontSize: "1.2rem" }}>📍</div>
                  <div>
                    <p style={{ fontWeight: 600, fontSize: "0.9rem" }}>Location</p>
                    <p style={{ fontSize: "0.85rem", color: "#475569" }}>86 Fateh Sher Rd, Samanabad, Lahore</p>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
                  <div style={{ color: "#0d9488", fontSize: "1.2rem" }}>💬</div>
                  <div>
                    <p style={{ fontWeight: 600, fontSize: "0.9rem" }}>Instant Contact</p>
                    <p style={{ fontSize: "0.85rem", color: "#475569" }}>WhatsApp: 0333 4121500</p>
                  </div>
                </div>
              </div>

              <a 
                href="https://wa.me/923334121500" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="btn btn-primary"
                style={{ marginTop: "24px", width: "100%", justifyContent: "center" }}
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Info Bar */}
      <section className="container" style={{ position: "relative", zIndex: 10 }}>
        <div className="info-row">
          <div className="info-card">
            <div className="info-icon-wrapper">📞</div>
            <div className="info-details">
              <h4>Call Clinic</h4>
              <p>0333 4121500</p>
              <p style={{ fontSize: "0.8rem", color: "#64748b" }}>Tap to call now</p>
            </div>
          </div>

          <div className="info-card">
            <div className="info-icon-wrapper">📍</div>
            <div className="info-details">
              <h4>Our Address</h4>
              <p>86 Fateh Sher Rd, Lahore</p>
              <p style={{ fontSize: "0.8rem", color: "#64748b" }}>Samanabad Town, 54000</p>
            </div>
          </div>

          <div className="info-card">
            <div className="info-icon-wrapper">🕒</div>
            <div className="info-details">
              <h4>Evening Hours</h4>
              <p>5:00 PM - 11:30 PM</p>
              <p style={{ fontSize: "0.8rem", color: "#64748b" }}>Sunday: By Appointment</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">Our Premium Dental Services</h2>
            <p className="section-subtitle">
              We provide comprehensive dental care for patients of all ages using advanced procedures and sterilized equipment.
            </p>
          </div>

          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon-bg">💎</div>
              <h3>Dental Implants</h3>
              <p>Restore your smile with long-lasting, natural-looking dental implants. They function exactly like real teeth.</p>
              <a href="#booking" className="service-link">Learn More ➔</a>
            </div>

            <div className="service-card">
              <div className="service-icon-bg">✨</div>
              <h3>Teeth Whitening</h3>
              <p>Brighten your teeth and remove tough stains in just one clinic visit with our safe teeth whitening procedure.</p>
              <a href="#booking" className="service-link">Learn More ➔</a>
            </div>

            <div className="service-card">
              <div className="service-icon-bg">⚡</div>
              <h3>Root Canal Treatment</h3>
              <p>Relieve tooth pain and save your natural decayed teeth with highly precise root canal therapy.</p>
              <a href="#booking" className="service-link">Learn More ➔</a>
            </div>

            <div className="service-card">
              <div className="service-icon-bg">🔗</div>
              <h3>Orthodontics (Braces)</h3>
              <p>Align your crooked teeth and correct your bite using traditional metal braces or clear cosmetic aligners.</p>
              <a href="#booking" className="service-link">Learn More ➔</a>
            </div>

            <div className="service-card">
              <div className="service-icon-bg">🧼</div>
              <h3>Scale & Polish</h3>
              <p>Prevent gum disease and remove plaque with a professional cleaning, leaving your mouth fresh and clean.</p>
              <a href="#booking" className="service-link">Learn More ➔</a>
            </div>

            <div className="service-card">
              <div className="service-icon-bg">💎</div>
              <h3>Cosmetic Dentistry</h3>
              <p>Improve your overall look with customized porcelain veneers, cosmetic crowns, and complete smile designs.</p>
              <a href="#booking" className="service-link">Learn More ➔</a>
            </div>
          </div>
        </div>
      </section>

      {/* Appointment Booking Section */}
      <section id="booking" className="section booking-section">
        <div className="container booking-grid">
          <div className="booking-text">
            <span className="booking-badge">Book Online</span>
            <h2>Schedule Your Visit in Less Than 2 Minutes</h2>
            <p>
              Fill out our simple booking form with your contact details and preferred timeslot. Once submitted, click the Green Button to send details directly to our doctor on WhatsApp for quick scheduling confirmation.
            </p>
            
            <ul className="bullet-list">
              <li className="bullet-item">
                <span className="bullet-check">✓</span> 
                <span>Sterilized instruments and modern diagnostic tools</span>
              </li>
              <li className="bullet-item">
                <span className="bullet-check">✓</span> 
                <span>Friendly environment for kids and dental-anxious patients</span>
              </li>
              <li className="bullet-item">
                <span className="bullet-check">✓</span> 
                <span>Convenient evening timings up to 11:30 PM</span>
              </li>
              <li className="bullet-item">
                <span className="bullet-check">✓</span> 
                <span>Free initial checkup consult when booking implants or braces</span>
              </li>
            </ul>
          </div>

          <div>
            <BookingForm />
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faqs" className="section section-bg-alt">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">Frequently Asked Questions</h2>
            <p className="section-subtitle">
              Have questions about appointments, costs, or treatments? Read through our clinic FAQs.
            </p>
          </div>

          <FaqSection />
        </div>
      </section>

      {/* Contact & Map Section */}
      <section id="contact" className="section">
        <div className="container">
          <div className="text-center">
            <h2 className="section-title">Visit Our Clinic</h2>
            <p className="section-subtitle">
              Ahmad Dental Clinic is situated in the heart of Samanabad Lahore. Walk-ins are welcome, but appointments are preferred.
            </p>
          </div>

          <div className="contact-grid">
            <div className="contact-card-box">
              <div className="contact-header">
                <h3>Contact Information</h3>
                <p>Feel free to contact us via phone, whatsapp or visit during clinic timings.</p>
              </div>

              <div className="contact-list">
                <div className="contact-item">
                  <div className="contact-icon">📍</div>
                  <div className="contact-details">
                    <h5>Address</h5>
                    <p>86 Fateh Sher Rd, 21 Acre scheme Samanabad Town, Lahore, 54000</p>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon">📞</div>
                  <div className="contact-details">
                    <h5>Phone Number</h5>
                    <p>0333 4121500</p>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon">💬</div>
                  <div className="contact-details">
                    <h5>WhatsApp</h5>
                    <p>0333 4121500 (Chat support available)</p>
                  </div>
                </div>

                <div className="contact-item">
                  <div className="contact-icon">🕒</div>
                  <div className="contact-details">
                    <h5>Opening Hours</h5>
                    <p>Open Daily: 05:00 PM - 11:30 PM</p>
                  </div>
                </div>
              </div>

              <div className="contact-socials">
                <a 
                  href="https://wa.me/923334121500" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="btn btn-outline"
                  style={{ width: "100%", justifyContent: "center" }}
                >
                  Message Doctor on WhatsApp
                </a>
              </div>
            </div>

            <div className="map-container">
              <iframe 
                src="https://maps.google.com/maps?q=86%20Fateh%20Sher%20Rd,%2021%20Acre%20scheme%20Samanabad%20Town,%20Lahore&t=&z=16&ie=UTF8&iwloc=&output=embed"
                className="map-iframe"
                allowFullScreen={true}
                loading="lazy"
                title="Ahmad Dental Clinic Google Maps Location"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <a href="#" className="logo footer-logo">
              <div className="logo-icon" style={{ fontSize: "0.95rem" }}>AD</div>
              <span>Ahmad Dental Clinic</span>
            </a>

            <div className="footer-nav">
              <a href="#" className="footer-nav-link">Home</a>
              <a href="#services" className="footer-nav-link">Services</a>
              <a href="#booking" className="footer-nav-link">Book Appointment</a>
              <a href="#faqs" className="footer-nav-link">FAQs</a>
              <a href="#contact" className="footer-nav-link">Contact</a>
            </div>
          </div>

          <div className="footer-bottom">
            <p>&copy; {new Date().getFullYear()} Ahmad Dental Clinic. All Rights Reserved.</p>
            <p>Designed with care in Lahore, Pakistan</p>
          </div>
        </div>
      </footer>
    </>
  );
}
