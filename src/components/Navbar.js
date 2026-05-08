"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY > 50;
      setIsScrolled((prev) => (prev !== scrolled ? scrolled : prev));
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mega menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (!e.target.closest(".mega-menu-trigger") && !e.target.closest(".mega-menu")) {
        setIsMegaMenuOpen(false);
      }
    };
    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  const toggleMegaMenu = (e) => {
    e.preventDefault();
    setIsMegaMenuOpen(!isMegaMenuOpen);
  };

  const services = [
    {
      title: "CCTV Solutions",
      description: "Advanced 4K surveillance & AI analytics",
      href: "/services/cctv",
      icon: "ph-video-camera"
    },
    {
      title: "Fire Alarm Systems",
      description: "Early detection & automated response",
      href: "/services/fire-alarm",
      icon: "ph-bell-ringing"
    },
    {
      title: "Smart Door Locks",
      description: "Biometric & RFID entry management",
      href: "/services/access-control",
      icon: "ph-fingerprint"
    },
    {
      title: "Time & Attendance",
      description: "Automated workforce management",
      href: "/services/time-attendance",
      icon: "ph-clock"
    },
    {
      title: "Electric Security Fencing",
      description: "High-voltage perimeter protection",
      href: "/services/electric-fence",
      icon: "ph-lightning"
    }
  ];

  return (
    <nav className={`navbar ${isScrolled ? "scrolled" : ""} ${isMegaMenuOpen ? "mega-menu-active" : ""}`}>
      <div className="nav-container">
        <Link href="/" className="logo">
          <div className="hexagon-icon"></div>
          <span>Safehive</span>
        </Link>
        
        <ul className={`nav-links ${isMobileMenuOpen ? "active" : ""}`}>
          <li><Link href="/" className={pathname === "/" ? "active" : ""}>Home</Link></li>
          <li className="mega-menu-trigger">
            <a 
              href="#" 
              onClick={toggleMegaMenu} 
              className={pathname.startsWith("/services") || isMegaMenuOpen ? "active" : ""}
            >
              Services <i className={`ph ph-caret-down ${isMegaMenuOpen ? "rotate" : ""}`}></i>
            </a>
            
            {/* Mega Menu */}
            <div className={`mega-menu glass-panel ${isMegaMenuOpen ? "open" : ""}`}>
              <div className="mega-menu-content">
                <div className="mega-menu-header">
                  <h3>Our Solutions</h3>
                  <p>Comprehensive security integrated into one platform.</p>
                </div>
                <div className="mega-menu-grid">
                  {services.map((service, idx) => (
                    <Link 
                      key={idx} 
                      href={service.href} 
                      className="mega-menu-item"
                      onClick={() => setIsMegaMenuOpen(false)}
                    >
                      <div className="item-icon">
                        <i className={`ph ${service.icon}`}></i>
                      </div>
                      <div className="item-text">
                        <h4>{service.title}</h4>
                        <p>{service.description}</p>
                      </div>
                      <i className="ph ph-arrow-right arrow"></i>
                    </Link>
                  ))}
                </div>
                <div className="mega-menu-footer">
                  <Link href="/#contact" onClick={() => setIsMegaMenuOpen(false)}>
                    Need a custom solution? <span>Get a Free Consultation →</span>
                  </Link>
                </div>
              </div>
            </div>
          </li>
          <li><Link href="/portfolio" className={pathname === "/portfolio" ? "active" : ""}>Portfolio</Link></li>
          <li><Link href="/#about">About</Link></li>
          <li><Link href="/#contact">Contact</Link></li>
        </ul>

        <div className="nav-actions">
          <Link href="/#contact" className="btn btn-primary">
            Get a Quote <i className="ph ph-arrow-right"></i>
          </Link>
          <div className="mobile-menu-toggle" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            <i className={`ph ${isMobileMenuOpen ? "ph-x" : "ph-list"}`}></i>
          </div>
        </div>
      </div>
    </nav>
  );
}
