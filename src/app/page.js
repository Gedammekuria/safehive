"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Navbar from "@/components/Navbar";

export default function Home() {

  useEffect(() => {
    // Intersection Observer for Scroll Reveals
    const revealElements = document.querySelectorAll(
      ".why-choose-card, .feature-image, .feature-text, .contact-form"
    );

    const revealOptions = {
      threshold: 0.15,
      rootMargin: "0px 0px -50px 0px",
    };

    const revealOnScroll = new IntersectionObserver((entries, observer) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.style.opacity = 1;
          entry.target.style.transform = "translateY(0)";
          observer.unobserve(entry.target);
        }
      });
    }, revealOptions);

    revealElements.forEach((el) => {
      if (el.style.opacity === "1") return; // Already revealed
      
      el.style.opacity = 0;
      if (el.classList.contains("feature-image")) {
        el.style.transform = "translateX(-50px)";
      } else if (el.classList.contains("feature-text")) {
        el.style.transform = "translateX(50px)";
      } else {
        el.style.transform = "translateY(50px)";
      }
      el.style.transition = "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)";
      revealOnScroll.observe(el);
    });

    return () => revealOnScroll.disconnect();
  }, []);

  return (
    <>
      <Navbar />

      {/* Hero Section */}
      <section id="home" className="hero">
        <div className="hero-background">
          <div className="glow-orb orb-1"></div>
          <div className="glow-orb orb-2"></div>
          <div className="grid-pattern"></div>
        </div>
        <div className="container hero-content-wrapper">
          <div className="hero-text">
            <div className="badge">
              <span className="pulse-dot"></span> Trusted by leading businesses across Ethiopia | 500+ Projects Delivered | 24/7 Support
            </div>
            <h1 style={{ color: "#000000" }}>
              Safehive — Your Main Security Partner.
            </h1>
            <p>
              Safehive is a trusted leader in intelligent security solutions, specializing in the design, supply, installation, and maintenance of advanced CCTV Surveillance Systems and Fire Alarm Systems across Ethiopia.
            </p>
            <div className="hero-actions">
              <a href="#contact" className="btn btn-primary btn-lg">Get a Free Site Assessment</a>
              <a href="#services" className="btn btn-outline btn-lg">View Our Solutions</a>
            </div>
          </div>
          <div className="hero-image">
            <div className="image-wrapper glass-panel">
              {/* Image removed for later replacement */}
              <div className="floating-card ccard-1">
                <i className="ph ph-shield-check text-success"></i>
                <div className="card-info">
                  <strong>System Active</strong>
                  <span>All areas secure</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Brand Partners Trust Bar */}
      <div style={{ background: "#f8fafc", padding: "3rem 0", borderBottom: "1px solid var(--panel-border)" }}>
        <div className="container">
          <p className="text-center" style={{ fontSize: "0.8rem", textTransform: "uppercase", letterSpacing: "2px", color: "var(--text-muted)", marginBottom: "1.5rem" }}>
            Technological Partners & Certified Systems
          </p>
          <div className="logo-marquee-wrapper" style={{ position: "relative" }}>
            <button 
              className="marquee-control prev" 
              onClick={() => {
                const container = document.querySelector('.logo-track-container');
                container.scrollBy({ left: -200, behavior: 'smooth' });
              }}
              style={{
                position: "absolute", left: "10px", top: "50%", transform: "translateY(-50%)",
                zIndex: "10", background: "white", border: "1px solid #ddd", borderRadius: "50%",
                width: "40px", height: "40px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
              }}
            >
              <i className="ph ph-caret-left"></i>
            </button>

            <div className="logo-track-container" style={{ overflow: "hidden" }}>
              <div className="logo-track">
                {/* Original Set */}
                <img src="/assets/partners/hikvision.svg" alt="Hikvision" className="marquee-logo" />
                <img src="/assets/partners/dahua.svg" alt="Dahua" className="marquee-logo" />
                <img src="/assets/partners/cisco.svg" alt="Cisco" className="marquee-logo" />
                <img src="/assets/partners/ezviz.png" alt="Ezviz" className="marquee-logo" />
                {/* Duplicated Set for Seamless Scroll */}
                <img src="/assets/partners/hikvision.svg" alt="Hikvision" className="marquee-logo" />
                <img src="/assets/partners/dahua.svg" alt="Dahua" className="marquee-logo" />
                <img src="/assets/partners/cisco.svg" alt="Cisco" className="marquee-logo" />
                <img src="/assets/partners/ezviz.png" alt="Ezviz" className="marquee-logo" />
                {/* Triplicated for extra smoothness on large screens */}
                <img src="/assets/partners/hikvision.svg" alt="Hikvision" className="marquee-logo" />
                <img src="/assets/partners/dahua.svg" alt="Dahua" className="marquee-logo" />
                <img src="/assets/partners/cisco.svg" alt="Cisco" className="marquee-logo" />
                <img src="/assets/partners/ezviz.png" alt="Ezviz" className="marquee-logo" />
              </div>
            </div>

            <button 
              className="marquee-control next" 
              onClick={() => {
                const container = document.querySelector('.logo-track-container');
                container.scrollBy({ left: 200, behavior: 'smooth' });
              }}
              style={{
                position: "absolute", right: "10px", top: "50%", transform: "translateY(-50%)",
                zIndex: "10", background: "white", border: "1px solid #ddd", borderRadius: "50%",
                width: "40px", height: "40px", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center",
                boxShadow: "0 4px 10px rgba(0,0,0,0.1)"
              }}
            >
              <i className="ph ph-caret-right"></i>
            </button>
          </div>
        </div>
      </div>

      {/* Services Section */}
      <section id="services" className="services">
        <div className="container">
          <div className="section-header text-center">
            <h2 style={{ color: "#000000" }}>Our Advanced solutions</h2>
            <p>We specialize in providing high-performance CCTV, Fire Alarm, and Access Control systems. Our professional solutions are designed to ensure the highest level of safety and security for your business, industry, and home.</p>
          </div>

          <div className="services-grid">
            <div className="service-card">
              <div className="icon-wrapper">
                <i className="ph ph-video-camera"></i>
              </div>
              <h3>CCTV Solutions</h3>
              <p>Experience the power of next-generation surveillance. From 4K ultra-HD cameras and AI-powered facial recognition to advanced night vision and remote monitoring — our CCTV solutions give you eyes on your premises 24/7.</p>
              <a href="/services/cctv" className="service-link">View CCTV Solutions <i className="ph ph-arrow-right"></i></a>
            </div>
            <div className="service-card">
              <div className="icon-wrapper">
                <i className="ph ph-bell-ringing"></i>
              </div>
              <h3>Fire Alarm Systems</h3>
              <p>Our intelligent Fire Alarm Systems don&apos;t just detect smoke — they think. Early detection, automated alerts, voice evacuation, and seamless integration ensure maximum safety with minimum disruption.</p>
              <a href="/services/fire-alarm" className="service-link">View Fire Alarms <i className="ph ph-arrow-right"></i></a>
            </div>
            <div className="service-card">
              <div className="icon-wrapper">
                <i className="ph ph-fingerprint"></i>
              </div>
              <h3>Smart Door Locks</h3>
              <p>Secure your premises with advanced electronic door locks, biometric scanners, and RFID systems. We provide total entry point management for businesses, factories, and commercial buildings.</p>
              <a href="/services/access-control" className="service-link">View Door Lock Solutions <i className="ph ph-arrow-right"></i></a>
            </div>
            <div className="service-card">
              <div className="icon-wrapper">
                <i className="ph ph-clock"></i>
              </div>
              <h3>Time & Attendance</h3>
              <p>Eliminate manual paperwork with automated workforce management. From biometric clock-ins to cloud-based payroll reporting, we make staff management accurate and effortless.</p>
              <a href="/services/time-attendance" className="service-link">View Attendance Systems <i className="ph ph-arrow-right"></i></a>
            </div>
            <div className="service-card">
              <div className="icon-wrapper">
                <i className="ph ph-lightning"></i>
              </div>
              <h3>Electric Security Fence</h3>
              <p>First-line perimeter defense that detects, deters, and delays intruders. Powerful, legal, and impenetrable protection with instant GSM mobile alerts.</p>
              <a href="/services/electric-fence" className="service-link">View Fencing Solutions <i className="ph ph-arrow-right"></i></a>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Showcase */}
      <section id="about" className="feature-showcase">
        <div className="container feature-wrapper">
          <div className="feature-image glass-panel">
            {/* Image removed for later replacement */}
            <div className="glow-orb orb-3"></div>
          </div>
          <div className="feature-text">
            <h2>Securing Tomorrow, <span className="text-gradient">Today.</span></h2>
            <p>Safehive is a trusted leader in intelligent security solutions, specializing in the design, supply, installation, and maintenance of advanced CCTV Surveillance Systems and Fire Alarm Systems across Ethiopia. At Safehive, we believe that true protection goes beyond installing cameras and detectors — it&apos;s about delivering total peace of mind. We combine cutting-edge technology with expert engineering to create secure, smart, and reliable environments for businesses, industries, institutions, and homes.</p>
            <ul className="feature-list">
              <li><i className="ph ph-check-circle text-gradient"></i> 10+ Years of specialized security expertise</li>
              <li><i className="ph ph-check-circle text-gradient"></i> Experienced technical engineers</li>
              <li><i className="ph ph-check-circle text-gradient"></i> End-to-end solutions: Design, Supply, Installation, Maintenance</li>
              <li><i className="ph ph-check-circle text-gradient"></i> Competitive pricing with premium quality</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Why Choose Section (Existing) */}
      <section className="services" style={{ background: "var(--bg-dark)", borderTop: "1px solid var(--panel-border)" }}>
        <div className="container">
          <div className="section-header text-center">
            <h2>Why You <span className="text-gradient">Choose Safehive</span></h2>
            <p>Combining decade-long expertise with cutting-edge technology for world-class protection.</p>
          </div>

          <div className="why-choose-grid">

            <div className="why-choose-card">
              <div className="card-left">
                <div className="icon-wrapper">
                  <i className="ph ph-medal"></i>
                </div>
                <h3>10+ Years Expertise</h3>
              </div>
              <div className="card-right">
                <p>Over a decade of specialized security intelligence delivering professional solutions across the region.</p>
              </div>
            </div>

            <div className="why-choose-card">
              <div className="card-left">
                <div className="icon-wrapper">
                  <i className="ph ph-wrench"></i>
                </div>
                <h3>Experienced Engineers</h3>
              </div>
              <div className="card-right">
                <p>Our technical team consists of fully experienced engineers dedicated to precision and safety excellence.</p>
              </div>
            </div>

            <div className="why-choose-card">
              <div className="card-left">
                <div className="icon-wrapper">
                  <i className="ph ph-infinity"></i>
                </div>
                <h3>End-to-End Care</h3>
              </div>
              <div className="card-right">
                <p>We handle everything: Site Design → Supply → Installation → 24/7 Preventive Maintenance.</p>
              </div>
            </div>

            <div className="why-choose-card">
              <div className="card-left">
                <div className="icon-wrapper">
                  <i className="ph ph-lightning"></i>
                </div>
                <h3>Rapid Response</h3>
              </div>
              <div className="card-right">
                <p>Security never sleeps. Our dedicated maintenance teams are on call around the clock to ensure your systems are always operational.</p>
              </div>
            </div>

            <div className="why-choose-card">
              <div className="card-left">
                <div className="icon-wrapper">
                  <i className="ph ph-handshake"></i>
                </div>
                <h3>Reliable Support</h3>
              </div>
              <div className="card-right">
                <p>Trusted after-sales services combined with competitive premium pricing and dedicated client care.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="cta-section" style={{ padding: "8rem 0" }}>
        <div className="container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", gap: "4rem", alignItems: "start" }}>
            
            {/* Left Side: Contact Info */}
            <div className="contact-info-panel reveal" style={{ textAlign: "left" }}>
              <h2 style={{ fontSize: "2.8rem", marginBottom: "1.5rem" }}>Get in <span className="text-gradient">Touch</span></h2>
              <p style={{ fontSize: "1.1rem", color: "var(--text-muted)", marginBottom: "3rem" }}>
                Ready to upgrade your security? Our team of experts is standing by to provide you with a free, no-obligation assessment and custom-tailored protection plan.
              </p>

              <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
                <div style={{ display: "flex", gap: "1.5rem", alignItems: "flex-start" }}>
                  <div className="icon-wrapper" style={{ width: "50px", height: "50px", flexShrink: 0, background: "rgba(14, 165, 233, 0.1)", color: "var(--primary-cyan)" }}>
                    <i className="ph ph-map-pin" style={{ fontSize: "1.5rem" }}></i>
                  </div>
                  <div>
                    <h4 style={{ fontSize: "1.1rem", marginBottom: "0.25rem" }}>Our Office</h4>
                    <p style={{ color: "var(--text-muted)" }}>Addis Ababa, Ethiopia<br />Bole Sub-city, Woreda 03</p>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "1.5rem", alignItems: "flex-start" }}>
                  <div className="icon-wrapper" style={{ width: "50px", height: "50px", flexShrink: 0, background: "rgba(37, 99, 235, 0.1)", color: "var(--primary-blue)" }}>
                    <i className="ph ph-phone" style={{ fontSize: "1.5rem" }}></i>
                  </div>
                  <div>
                    <h4 style={{ fontSize: "1.1rem", marginBottom: "0.25rem" }}>Phone Number</h4>
                    <p style={{ color: "var(--text-muted)" }}>+251 911 234 567<br />Mon-Sat, 8:30 AM - 5:30 PM</p>
                  </div>
                </div>

                <div style={{ display: "flex", gap: "1.5rem", alignItems: "flex-start" }}>
                  <div className="icon-wrapper" style={{ width: "50px", height: "50px", flexShrink: 0, background: "rgba(14, 165, 233, 0.1)", color: "var(--primary-cyan)" }}>
                    <i className="ph ph-envelope-simple" style={{ fontSize: "1.5rem" }}></i>
                  </div>
                  <div>
                    <h4 style={{ fontSize: "1.1rem", marginBottom: "0.25rem" }}>Email Address</h4>
                    <p style={{ color: "var(--text-muted)" }}>info@safehive-sys.com<br />support@safehive-sys.com</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="contact-form-wrapper reveal">
              <form className="contact-form glass-panel" onSubmit={(e) => e.preventDefault()} style={{ textAlign: "left", margin: 0, maxWidth: "100%", padding: "3rem" }}>
                <h3 style={{ fontSize: "1.5rem", marginBottom: "2rem" }}>Send us a Message</h3>
                
                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", marginBottom: "1.5rem" }}>
                  <div className="input-field">
                    <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", color: "var(--text-muted)" }}>First Name *</label>
                    <input type="text" placeholder="John" required />
                  </div>
                  <div className="input-field">
                    <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", color: "var(--text-muted)" }}>Last Name *</label>
                    <input type="text" placeholder="Doe" required />
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", marginBottom: "1.5rem" }}>
                  <div className="input-field">
                    <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", color: "var(--text-muted)" }}>Company Name</label>
                    <input type="text" placeholder="Safehive Inc." />
                  </div>
                  <div className="input-field">
                    <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", color: "var(--text-muted)" }}>Phone Number</label>
                    <input type="tel" placeholder="+251 ..." />
                  </div>
                </div>

                <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", marginBottom: "1.5rem" }}>
                  <div className="input-field">
                    <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", color: "var(--text-muted)" }}>Email *</label>
                    <input type="email" placeholder="john@example.com" required />
                  </div>
                  <div className="input-field">
                    <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", color: "var(--text-muted)" }}>Service Type</label>
                    <select required defaultValue="">
                      <option value="" disabled>Select a service</option>
                      <option value="cctv">CCTV Solutions</option>
                      <option value="fire">Fire Alarm Systems</option>
                      <option value="locks">Smart Door Locks</option>
                      <option value="attendance">Time & Attendance</option>
                      <option value="fence">Electric Security Fence</option>
                    </select>
                  </div>
                </div>

                <div className="input-field" style={{ marginBottom: "2rem" }}>
                  <label style={{ display: "block", marginBottom: "0.5rem", fontSize: "0.9rem", color: "var(--text-muted)" }}>Tell us about your project</label>
                  <textarea placeholder="Describe your security needs here..." rows="4"></textarea>
                </div>
                
                <button type="submit" className="btn btn-primary btn-lg" style={{ width: "100%" }}>
                  Request Consultation <i className="ph ph-paper-plane-tilt"></i>
                </button>
              </form>
            </div>

          </div>
        </div>
      </section>

      <footer>
        <div className="container footer-content">
          <div className="footer-brand">
            <div className="logo">
              <div className="hexagon-icon"></div>
              <span>Safehive</span>
            </div>
            <p>Safehive is a trusted leader in intelligent security solutions, specializing in the design, supply, installation, and maintenance of advanced CCTV and Fire Alarm Systems across Ethiopia.</p>
            <div className="sh-footer-socials">
              <a href="#" className="sh-social-item"><i className="ph ph-facebook-logo"></i></a>
              <a href="#" className="sh-social-item"><i className="ph ph-linkedin-logo"></i></a>
              <a href="#" className="sh-social-item"><i className="ph ph-x-logo"></i></a>
              <a href="#" className="sh-social-item"><i className="ph ph-instagram-logo"></i></a>
            </div>
          </div>
          <div className="footer-links">
            <h4>Quick Links</h4>
            <a href="#home">Home</a>
            <a href="#services">Services</a>
            <a href="#about">About</a>
          </div>
          <div className="footer-contact">
            <h4>Contact</h4>
            <p>info@safehive-sys.com</p>
            <p>1-800-Safehive</p>
          </div>
        </div>
        <div className="copyright text-center">
          <p>&copy; 2026 Safehive. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
}



