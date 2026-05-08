"use client";

import { useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function PortfolioPage() {
    useEffect(() => {
        const revealElements = document.querySelectorAll(".project-card, .glass-panel");
        const revealOptions = { threshold: 0.1, rootMargin: "0px 0px -50px 0px" };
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
            if (el.style.opacity === "1") return;
            el.style.opacity = 0;
            el.style.transform = "translateY(30px)";
            el.style.transition = "all 0.6s cubic-bezier(0.16, 1, 0.3, 1)";
            revealOnScroll.observe(el);
        });

        return () => revealOnScroll.disconnect();
    }, []);

    const projects = [
        {
            title: "Industrial Complex CCTV",
            category: "Surveillance",
            client: "Commercial Client",
            description: "Full-scale 4K AI surveillance system with facial recognition for a 50,000 sq ft warehouse.",
            icon: "ph-video-camera"
        },
        {
            title: "Hospital Fire Safety",
            category: "Fire Protection",
            client: "Medical Center",
            description: "Advanced fire alarm and smoke detection system integrated with hospital management software.",
            icon: "ph-bell-ringing"
        },
        {
            title: "Corporate HQ Access",
            category: "Security Control",
            client: "Tech Firm HQ",
            description: "Biometric and RFID entry management for over 500 employees across multiple entry points.",
            icon: "ph-fingerprint"
        },
        {
            title: "Luxury Hotel Security",
            category: "Surveillance",
            client: "Grand Resort",
            description: "Discrete high-definition monitoring and security hub setup for a 5-star hotel environment.",
            icon: "ph-shield-check"
        },
        {
            title: "Smart Bank Entry",
            category: "Security Control",
            client: "National Bank",
            description: "High-security anti-tailgating systems and remote-monitored maglocks for secure zones.",
            icon: "ph-lock-keyhole"
        },
        {
            title: "Factory Emergency Sys",
            category: "Fire Protection",
            client: "Manufacturing Plant",
            description: "Voice evacuation and automated suppression link for a high-risk manufacturing floor.",
            icon: "ph-warning-octagon"
        }
    ];

    return (
        <>
            <Navbar />

            {/* Hero Section */}
            <section style={{ 
                padding: "10rem 0 5rem", 
                background: "var(--bg-dark)", 
                position: "relative",
                overflow: "hidden"
            }}>
                <div className="hero-background" style={{ position: "absolute", inset: 0, zIndex: -1 }}>
                    <div className="glow-orb orb-1" style={{ top: "10%", left: "5%", background: "var(--primary-cyan)" }}></div>
                    <div className="grid-pattern"></div>
                </div>

                <div className="container">
                    <div className="section-header text-center">
                        <h1 style={{ fontSize: "3.5rem", fontFamily: "var(--font-heading)", marginBottom: "1rem" }}>
                            Our <span className="text-gradient">Portfolio</span>
                        </h1>
                        <p style={{ fontSize: "1.2rem", color: "var(--text-muted)", maxWidth: "800px", margin: "0 auto" }}>
                            Explore our history of delivering world-class security installations across Ethiopia. From government facilities to corporate headquarters.
                        </p>
                    </div>
                </div>
            </section>

            {/* Portfolio Grid */}
            <section style={{ paddingBottom: "10rem", background: "var(--bg-dark)" }}>
                <div className="container">
                    <div style={{ 
                        display: "grid", 
                        gridTemplateColumns: "repeat(auto-fill, minmax(350px, 1fr))", 
                        gap: "2.5rem" 
                    }}>
                        {projects.map((project, idx) => (
                            <div key={idx} className="project-card glass-panel" style={{
                                padding: "2rem",
                                borderRadius: "24px",
                                border: "1px solid var(--panel-border)",
                                background: "var(--panel-bg)",
                                transition: "var(--transition-smooth)",
                                position: "relative",
                                overflow: "hidden"
                            }}>
                                <div style={{
                                    width: "50px",
                                    height: "50px",
                                    background: "rgba(14, 165, 233, 0.1)",
                                    borderRadius: "12px",
                                    display: "flex",
                                    alignItems: "center",
                                    justifyContent: "center",
                                    color: "var(--primary-cyan)",
                                    fontSize: "1.5rem",
                                    marginBottom: "1.5rem"
                                }}>
                                    <i className={`ph ${project.icon}`}></i>
                                </div>
                                <span style={{ 
                                    fontSize: "0.8rem", 
                                    textTransform: "uppercase", 
                                    letterSpacing: "1px", 
                                    color: "var(--primary-blue)",
                                    fontWeight: "700"
                                }}>
                                    {project.category}
                                </span>
                                <h3 style={{ 
                                    fontSize: "1.4rem", 
                                    marginTop: "0.5rem", 
                                    marginBottom: "1rem",
                                    fontFamily: "var(--font-heading)"
                                }}>
                                    {project.title}
                                </h3>
                                <p style={{ color: "var(--text-muted)", fontSize: "0.95rem", marginBottom: "1.5rem" }}>
                                    {project.description}
                                </p>
                                <div style={{ 
                                    paddingTop: "1.5rem", 
                                    borderTop: "1px solid rgba(0,0,0,0.05)",
                                    display: "flex",
                                    justifyContent: "space-between",
                                    alignItems: "center"
                                }}>
                                    <span style={{ fontSize: "0.85rem", color: "var(--text-primary)", fontWeight: "600" }}>
                                        Client: {project.client}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Call to Action */}
            <section style={{ padding: "8rem 0", background: "var(--bg-darker)", borderTop: "1px solid var(--panel-border)" }}>
                <div className="container text-center">
                    <h2 style={{ fontSize: "2.5rem", fontFamily: "var(--font-heading)", marginBottom: "1.5rem" }}>
                        Do you have a <span className="text-gradient">vision?</span>
                    </h2>
                    <p style={{ color: "var(--text-muted)", marginBottom: "2.5rem", fontSize: "1.1rem" }}>
                        Let us help you design and implement a security solution that protects your business and assets.
                    </p>
                    <Link href="/#contact" className="btn btn-primary btn-lg">
                        Start Your Project Today <i className="ph ph-arrow-right"></i>
                    </Link>
                </div>
            </section>

            <footer style={{ background: "var(--bg-dark)", borderTop: "1px solid var(--panel-border)", padding: "4rem 0" }}>
                <div className="container text-center text-muted">
                    <p>&copy; 2026 Safehive Security Solutions. All Rights Reserved.</p>
                </div>
            </footer>
        </>
    );
}
