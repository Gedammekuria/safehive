"use client";

import { useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function ElectricFenceServicePage() {
    useEffect(() => {
        const revealElements = document.querySelectorAll(".service-card, .glass-panel");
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
                <div className="glow-orb orb-1" style={{ top: "10%", left: "5%", background: "var(--primary-cyan)" }}></div>
                <div className="grid-pattern"></div>
            </div>

            <section style={{ paddingTop: "10rem", minHeight: "100vh", paddingBottom: "5rem" }}>
                <div className="container">

                    {/* Header */}
                    <div className="section-header text-center" style={{ marginBottom: "5rem" }}>
                        <h1 style={{ fontSize: "3.5rem", fontFamily: "var(--font-heading)", marginBottom: "1rem" }}>
                            Electric Security <span className="text-gradient">Fencing</span>
                        </h1>
                        <p style={{ fontSize: "1.2rem", color: "var(--text-muted)", maxWidth: "800px", margin: "0 auto" }}>
                            First-line perimeter defense that detects, deters, and delays intruders before they reach your building. Powerful, legal, and impenetrable protection.
                        </p>
                    </div>

                    {/* Key Features Section */}
                    <div style={{ marginBottom: "6rem" }}>
                        <div className="section-header text-center" style={{ marginBottom: "4rem" }}>
                            <h2 style={{ fontSize: "2.5rem", fontFamily: "var(--font-heading)" }}>
                                Key <span className="text-gradient">Features</span>
                            </h2>
                        </div>

                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", gap: "2.5rem" }}>

                            {/* Feature 1 */}
                            <div className="service-card" style={{ padding: "2.5rem" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "1.2rem" }}>
                                    <div className="icon-wrapper" style={{ width: "50px", height: "50px", flexShrink: 0, background: "rgba(14, 165, 233, 0.1)", color: "var(--primary-cyan)" }}>
                                        <i className="ph ph-lightning" style={{ fontSize: "1.5rem" }}></i>
                                    </div>
                                    <h4 style={{ fontSize: "1.25rem", fontWeight: "700" }}>High-Voltage Deterrence</h4>
                                </div>
                                <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
                                    Delivers a powerful but non-lethal short-duration high-voltage shock that immediately repels any intruder attempting to climb or cut the fence.
                                </p>
                            </div>

                            {/* Feature 2 */}
                            <div className="service-card" style={{ padding: "2.5rem" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "1.2rem" }}>
                                    <div className="icon-wrapper" style={{ width: "50px", height: "50px", flexShrink: 0, background: "rgba(37, 99, 235, 0.1)", color: "var(--primary-blue)" }}>
                                        <i className="ph ph-bell-ringing" style={{ fontSize: "1.5rem" }}></i>
                                    </div>
                                    <h4 style={{ fontSize: "1.25rem", fontWeight: "700" }}>Tamper Alarm Activation</h4>
                                </div>
                                <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
                                    Instantly triggers high-decibel sirens and strobe lights if the wires are cut, short-circuited, or if any attempt is made to spread the wires.
                                </p>
                            </div>

                            {/* Feature 3 */}
                            <div className="service-card" style={{ padding: "2.5rem" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "1.2rem" }}>
                                    <div className="icon-wrapper" style={{ width: "50px", height: "50px", flexShrink: 0, background: "rgba(14, 165, 233, 0.1)", color: "var(--primary-cyan)" }}>
                                        <i className="ph ph-broadcast" style={{ fontSize: "1.5rem" }}></i>
                                    </div>
                                    <h4 style={{ fontSize: "1.25rem", fontWeight: "700" }}>GSM Mobile Alerts</h4>
                                </div>
                                <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
                                    Integrated GSM communicators send real-time SMS alerts to your phone, notifying you exactly which zone has been breached or tampered with.
                                </p>
                            </div>

                            {/* Feature 4 */}
                            <div className="service-card" style={{ padding: "2.5rem" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "1.2rem" }}>
                                    <div className="icon-wrapper" style={{ width: "50px", height: "50px", flexShrink: 0, background: "rgba(37, 99, 235, 0.1)", color: "var(--primary-blue)" }}>
                                        <i className="ph ph-shield-check" style={{ fontSize: "1.5rem" }}></i>
                                    </div>
                                    <h4 style={{ fontSize: "1.25rem", fontWeight: "700" }}>CCTV Integration</h4>
                                    <h4 style={{ fontSize: "1.25rem", fontWeight: "700" }}>CCTV Integration</h4>
                                </div>
                                <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
                                    Link your electric fence to your CCTV system to automatically trigger cameras to record and pan towards the exact location of the alarm.
                                </p>
                            </div>

                        </div>
                    </div>

                    {/* What You Get & Technologies We Use */}
                    <div style={{ marginBottom: "8rem", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(450px, 1fr))", gap: "3rem" }}>
                        
                        {/* What You Get */}
                        <div className="glass-panel" style={{ padding: "3rem", borderRadius: "30px" }}>
                            <h2 style={{ fontSize: "2rem", fontFamily: "var(--font-heading)", marginBottom: "2rem" }}>
                                What You <span className="text-gradient">Get</span>
                            </h2>
                            <ul style={{ listStyle: "none", padding: 0 }}>
                                {[
                                    { title: "Physical Deterrence", desc: "Visible high-voltage warning signs and stainless steel wire arrays stop intruders." },
                                    { title: "Zone Monitoring", desc: "Precise identification of where a breach occurred on large perimeters." },
                                    { title: "Weatherproof Durability", desc: "Stainless steel wires and high-quality insulators built for long-term outdoor exposure." },
                                    { title: "24/7 Protection", desc: "Continuous monitoring even during power outages via dedicated battery backup systems." }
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
                                    { icon: "ph-lightning", label: "Smart Energizers" },
                                    { icon: "ph-broadcast", label: "GSM Modules" },
                                    { icon: "ph-shield", label: "Stainless Steel Wire" },
                                    { icon: "ph-battery-high", label: "Deep Cycle Backups" },
                                    { icon: "ph-warning-diamond", label: "Warning Sensors" },
                                    { icon: "ph-lock-keyhole", label: "Keypad Control" }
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
                                We utilize high-performance energizers from **Nemtek** and **Hammer**, known for reliability in harsh security environments.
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
                                    Electric fencing is the most cost-effective way to secure large perimeters. Investment depends on:
                                </p>
                                <ul style={{ marginTop: "1rem", color: "var(--text-muted)", listStyleType: "disc", paddingLeft: "1.2rem" }}>
                                    <li>Total perimeter distance (linear meters)</li>
                                    <li>Number of horizontal strands (typically 6, 8, or 10)</li>
                                    <li>Type of wall/structure (Free-standing vs Wall-top)</li>
                                </ul>
                                <p style={{ marginTop: "1rem", fontWeight: "600", color: "var(--text-primary)" }}>
                                    A single electric fence can replace the need for multiple static security guards.
                                </p>
                            </div>

                            {/* Timeline */}
                            <div style={{ borderLeft: "4px solid var(--primary-blue)", paddingLeft: "2rem" }}>
                                <h3 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>Timeline</h3>
                                <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
                                    <div style={{ display: "flex", gap: "1rem" }}>
                                        <div style={{ background: "var(--primary-blue)", color: "white", width: "24px", height: "24px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: "0.75rem", fontWeight: "bold" }}>1</div>
                                        <div>
                                            <strong>Day 01: Perimeter Survey</strong>
                                            <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Measuring boundary lines and identifying structural support needs.</p>
                                        </div>
                                    </div>
                                    <div style={{ display: "flex", gap: "1rem" }}>
                                        <div style={{ background: "var(--primary-blue)", color: "white", width: "24px", height: "24px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: "0.75rem", fontWeight: "bold" }}>2</div>
                                        <div>
                                            <strong>Day 02-04: Bracket & Wire Installation</strong>
                                            <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Mounting brackets, tensioning wires, and installing the energizer.</p>
                                        </div>
                                    </div>
                                    <div style={{ display: "flex", gap: "1rem" }}>
                                        <div style={{ background: "var(--primary-blue)", color: "white", width: "24px", height: "24px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: "0.75rem", fontWeight: "bold" }}>3</div>
                                        <div>
                                            <strong>Day 05: Testing & Compliance</strong>
                                            <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Voltage testing, alarm verification, and safety certification.</p>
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
                    <p>At Safehive, your perimeter is our priority. <br />Advanced Technology • Professional Service • Lasting Protection</p>
                </div>
            </footer>
        </>
    );
}
