"use client";

import { useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function FireAlarmServicePage() {
    useEffect(() => {
        const revealElements = document.querySelectorAll(".service-card, .glass-panel, .timeline-item");
        const revealOptions = { threshold: 0.15, rootMargin: "0px 0px -50px 0px" };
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
            el.style.transform = "translateY(50px)";
            el.style.transition = "all 0.8s cubic-bezier(0.16, 1, 0.3, 1)";
            revealOnScroll.observe(el);
        });

        return () => revealOnScroll.disconnect();
    }, []);

    return (
        <>
            <Navbar />

            {/* Decorative Background */}
            <div className="hero-background" style={{ height: "50vh", position: "absolute", inset: 0, zIndex: -1 }}>
                <div className="glow-orb orb-1" style={{ top: "10%", left: "5%", background: "var(--primary-blue)" }}></div>
                <div className="grid-pattern"></div>
            </div>

            <section style={{ paddingTop: "10rem", minHeight: "100vh", paddingBottom: "5rem" }}>
                <div className="container">

                    {/* Header */}
                    <div className="section-header text-center" style={{ marginBottom: "5rem" }}>
                        <h1 style={{ fontSize: "3.5rem", fontFamily: "var(--font-heading)", marginBottom: "1rem" }}>
                            Intelligent <span className="text-gradient">Fire Alarms</span>
                        </h1>
                        <p style={{ fontSize: "1.2rem", color: "var(--text-muted)", maxWidth: "800px", margin: "0 auto" }}>
                            When every second counts, trust Safehive. Early detection, automated alerts, and seamless integration for maximum life safety.
                        </p>
                    </div>

                    {/* Key Features Section */}

                    {/* Key Modern Features - Grid */}
                    <div style={{ marginBottom: "6rem" }}>
                        <div className="section-header text-center" style={{ marginBottom: "4rem" }}>
                            <h2 style={{ fontSize: "2.5rem", fontFamily: "var(--font-heading)" }}>
                                Key <span className="text-gradient">Features</span>
                            </h2>
                            <p style={{ fontSize: "1.1rem", color: "var(--text-muted)", maxWidth: "700px", margin: "1rem auto 0" }}>
                                Intelligent fire protection that thinks, alerts, and saves lives with pinpoint accuracy and total reliability.
                            </p>
                        </div>

                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", gap: "2.5rem" }}>

                            {/* Feature 1 */}
                            <div className="service-card" style={{ padding: "2.5rem" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "1.2rem" }}>
                                    <div className="icon-wrapper" style={{ width: "50px", height: "50px", flexShrink: 0, background: "rgba(14, 165, 233, 0.1)", color: "var(--primary-cyan)" }}>
                                        <i className="ph ph-timer" style={{ fontSize: "1.5rem" }}></i>
                                    </div>
                                    <h4 style={{ fontSize: "1.25rem", fontWeight: "700" }}>Early Detection Tech</h4>
                                </div>
                                <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
                                    Ultra-sensitive smoke and heat tracing that identifies fire at the smoldering stage while significantly reducing false alarms.
                                </p>
                            </div>

                            {/* Feature 2 */}
                            <div className="service-card" style={{ padding: "2.5rem" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "1.2rem" }}>
                                    <div className="icon-wrapper" style={{ width: "50px", height: "50px", flexShrink: 0, background: "rgba(37, 99, 235, 0.1)", color: "var(--primary-blue)" }}>
                                        <i className="ph ph-intersect" style={{ fontSize: "1.5rem" }}></i>
                                    </div>
                                    <h4 style={{ fontSize: "1.25rem", fontWeight: "700" }}>Seamless Integration</h4>
                                </div>
                                <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
                                    Unified control that links your fire alarms with CCTV, access control, and building management for a total safety response.
                                </p>
                            </div>

                            {/* Feature 3 */}
                            <div className="service-card" style={{ padding: "2.5rem" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "1.2rem" }}>
                                    <div className="icon-wrapper" style={{ width: "50px", height: "50px", flexShrink: 0, background: "rgba(14, 165, 233, 0.1)", color: "var(--primary-cyan)" }}>
                                        <i className="ph ph-microphone-stage" style={{ fontSize: "1.5rem" }}></i>
                                    </div>
                                    <h4 style={{ fontSize: "1.25rem", fontWeight: "700" }}>Voice Evacuation</h4>
                                </div>
                                <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
                                    Automated clear voice guidance and synchronized emergency lighting to lead people safely to exits during high-stress events.
                                </p>
                            </div>

                            {/* Feature 4 */}
                            <div className="service-card" style={{ padding: "2.5rem" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "1.2rem" }}>
                                    <div className="icon-wrapper" style={{ width: "50px", height: "50px", flexShrink: 0, background: "rgba(37, 99, 235, 0.1)", color: "var(--primary-blue)" }}>
                                        <i className="ph ph-bell-simple-ringing" style={{ fontSize: "1.5rem" }}></i>
                                    </div>
                                    <h4 style={{ fontSize: "1.25rem", fontWeight: "700" }}>Remote Monitoring</h4>
                                </div>
                                <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
                                    24/7 off-site monitoring with instant SMS and Email alerts sent directly to your phone the moment a sensor is triggered.
                                </p>
                            </div>

                            {/* Feature 5 */}
                            <div className="service-card" style={{ padding: "2.5rem" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "1.2rem" }}>
                                    <div className="icon-wrapper" style={{ width: "50px", height: "50px", flexShrink: 0, background: "rgba(14, 165, 233, 0.1)", color: "var(--primary-cyan)" }}>
                                        <i className="ph ph-certificate" style={{ fontSize: "1.5rem" }}></i>
                                    </div>
                                    <h4 style={{ fontSize: "1.25rem", fontWeight: "700" }}>Standards Compliance</h4>
                                </div>
                                <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
                                    Every installation is fully compliant with Ethiopian Standards and international NFPA life safety regulations.
                                </p>
                            </div>

                        </div>

                        <div style={{ marginTop: "4rem", textAlign: "center" }}>
                            <Link href="/#contact" className="btn btn-primary btn-lg">
                                Protect Your Business – Let’s Talk <i className="ph ph-arrow-right"></i>
                            </Link>
                        </div>
                    </div>

                    {/* What You Get & Technologies We Use - Side by Side Grid */}
                    <div style={{ marginBottom: "8rem", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(450px, 1fr))", gap: "3rem" }}>
                        
                        {/* What You Get */}
                        <div className="glass-panel" style={{ padding: "3rem", borderRadius: "30px" }}>
                            <h2 style={{ fontSize: "2rem", fontFamily: "var(--font-heading)", marginBottom: "2rem" }}>
                                What You <span className="text-gradient">Get</span>
                            </h2>
                            <ul style={{ listStyle: "none", padding: 0 }}>
                                {[
                                    { title: "NFPA Compliant Systems", desc: "Full adherence to international life safety standards for legal and building compliance." },
                                    { title: "Pinpoint Accuracy", desc: "Addressable panels that tell you the exact room where a fire is detected." },
                                    { title: "Life-Saving Notifications", desc: "High-decibel sirens and strobe lights to ensure immediate evacuation awareness." },
                                    { title: "24/7 Off-site Alerts", desc: "Instant mobile notifications for fire events, even when your building is empty." }
                                ].map((item, i) => (
                                    <li key={i} style={{ display: "flex", gap: "1rem", marginBottom: "1.5rem" }}>
                                        <i className="ph ph-check-circle" style={{ color: "var(--primary-cyan)", fontSize: "1.5rem", marginTop: "0.2rem" }}></i>
                                        <div>
                                            <strong style={{ display: "block", fontSize: "1.1rem" }}>{item.title}</strong>
                                            <span style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>{item.desc}</span>
                                        </div>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Technologies We Use */}
                        <div className="glass-panel" style={{ padding: "3rem", borderRadius: "30px" }}>
                            <h2 style={{ fontSize: "2rem", fontFamily: "var(--font-heading)", marginBottom: "2rem" }}>
                                Technologies We <span className="text-gradient">Use</span>
                            </h2>
                            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem" }}>
                                {[
                                    { icon: "ph-fire", label: "Intelligent Sensing" },
                                    { icon: "ph-broadcast", label: "Wireless Detection" },
                                    { icon: "ph-megaphone", label: "Voice Evacuation" },
                                    { icon: "ph-lightning", label: "Fire-Rated Red Cable" },
                                    { icon: "ph-intersect", label: "BMS Integration" },
                                    { icon: "ph-shield-plus", label: "Anti-False Alarm" }
                                ].map((tech, i) => (
                                    <div key={i} style={{ 
                                        padding: "1.2rem", 
                                        background: "rgba(255,255,255,0.03)", 
                                        borderRadius: "15px",
                                        display: "flex",
                                        alignItems: "center",
                                        gap: "0.8rem",
                                        border: "1px solid rgba(255,255,255,0.05)"
                                    }}>
                                        <i className={`ph ${tech.icon}`} style={{ color: "var(--primary-blue)", fontSize: "1.2rem" }}></i>
                                        <span style={{ fontWeight: "600", fontSize: "0.9rem" }}>{tech.label}</span>
                                    </div>
                                ))}
                            </div>
                            <p style={{ marginTop: "2rem", color: "var(--text-muted)", fontSize: "0.9rem" }}>
                                We utilize certified hardware from industry leaders to ensure your fire system is <strong>always</strong> ready to save lives.
                            </p>
                        </div>
                    </div>

                    {/* Investment and Timeline */}
                    <div style={{ marginBottom: "8rem" }}>
                        <div className="section-header text-center" style={{ marginBottom: "4rem" }}>
                            <h2 style={{ fontSize: "2.5rem", fontFamily: "var(--font-heading)" }}>
                                Investment & <span className="text-gradient">Timeline</span>
                            </h2>
                        </div>

                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", gap: "3rem" }}>
                            {/* Investment */}
                            <div style={{ borderLeft: "4px solid var(--primary-cyan)", paddingLeft: "2rem" }}>
                                <h3 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>Investment</h3>
                                <p style={{ color: "var(--text-muted)", lineHeight: "1.7" }}>
                                    Fire protection is more than a cost; it is a vital life-safety insurance policy. Our pricing is calculated based on:
                                </p>
                                <ul style={{ marginTop: "1rem", color: "var(--text-muted)", listStyleType: "disc", paddingLeft: "1.2rem" }}>
                                    <li>Building occupancy type (Residential, Industry, Commercial)</li>
                                    <li>Zone count and detector density required by law</li>
                                    <li>Integration with suppression and ventilation systems</li>
                                </ul>
                                <p style={{ marginTop: "1rem", fontWeight: "600", color: "var(--text-primary)" }}>
                                    Protecting your business assets can lower insurance premiums by up to 15%.
                                </p>
                            </div>

                            {/* Timeline */}
                            <div style={{ borderLeft: "4px solid var(--primary-blue)", paddingLeft: "2rem" }}>
                                <h3 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>Timeline</h3>
                                <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
                                    <div style={{ display: "flex", gap: "1rem" }}>
                                        <div style={{ background: "var(--primary-blue)", color: "white", width: "24px", height: "24px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: "0.75rem", fontWeight: "bold" }}>1</div>
                                        <div>
                                            <strong>Day 01: Fire Risk Survey</strong>
                                            <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Mapping detector placement according to smoke travel physics.</p>
                                        </div>
                                    </div>
                                    <div style={{ display: "flex", gap: "1rem" }}>
                                        <div style={{ background: "var(--primary-blue)", color: "white", width: "24px", height: "24px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: "0.75rem", fontWeight: "bold" }}>2</div>
                                        <div>
                                            <strong>Day 02-05: Red-Line Cabling & Installation</strong>
                                            <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Installing red-rated cables, sensors, and the control hub.</p>
                                        </div>
                                    </div>
                                    <div style={{ display: "flex", gap: "1rem" }}>
                                        <div style={{ background: "var(--primary-blue)", color: "white", width: "24px", height: "24px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: "0.75rem", fontWeight: "bold" }}>3</div>
                                        <div>
                                            <strong>Day 06: Commissioning & Certification</strong>
                                            <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Full smoke test and issuing of the compliance certificate.</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>


                </div>
            </section>

            {/* Simplified Footer */}
            <footer>
                <div className="container text-center text-muted" style={{ padding: "2rem 0" }}>
                    <p>At Safehive, your safety is our priority. <br />Advanced Technology • Professional Service • Lasting Protection</p>
                </div>
            </footer>
        </>
    );
}
