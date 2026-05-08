"use client";

import { useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function AccessControlServicePage() {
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
            <div className="hero-background" style={{ 
                height: "70vh", 
                position: "absolute", 
                top: "80px",
                left: 0,
                right: 0,
                zIndex: -1,
                backgroundImage: "linear-gradient(to bottom, rgba(255, 255, 255, 0.7), rgba(255, 255, 255, 0.95))",
                backgroundSize: "cover",
                backgroundPosition: "center",
                backgroundRepeat: "no-repeat",
                opacity: "0.3"
            }}>
                <div className="glow-orb orb-2" style={{ top: "10%", right: "10%", background: "var(--primary-cyan)" }}></div>
                <div className="grid-pattern"></div>
            </div>

            <section style={{ paddingTop: "10rem", minHeight: "100vh", paddingBottom: "5rem" }}>
                <div className="container">

                    {/* Header */}
                    <div className="section-header text-center" style={{ marginBottom: "5rem" }}>
                        <h1 style={{ fontSize: "3.5rem", fontFamily: "var(--font-heading)", marginBottom: "1rem" }}>
                            Smart <span className="text-gradient">Door Locks</span>
                        </h1>
                        <p style={{ fontSize: "1.2rem", color: "var(--text-muted)", maxWidth: "800px", margin: "0 auto" }}>
                            Sophisticated biometric and digital entry solutions that put your facility’s security entry-points under total control.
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
                                Frictionless entry combined with iron-clad perimeter security. Experience next-gen access intelligence.
                            </p>
                        </div>

                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", gap: "2.5rem" }}>

                            {/* Feature 1 */}
                            <div className="service-card" style={{ padding: "2.5rem" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "1.2rem" }}>
                                    <div className="icon-wrapper" style={{ width: "50px", height: "50px", flexShrink: 0, background: "rgba(14, 165, 233, 0.1)", color: "var(--primary-cyan)" }}>
                                        <i className="ph ph-hand-eye" style={{ fontSize: "1.5rem" }}></i>
                                    </div>
                                    <h4 style={{ fontSize: "1.25rem", fontWeight: "700" }}>Touchless Entry</h4>
                                </div>
                                <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
                                    Eliminate physical contact with secure Mobile Credentials, QR Code scanning, and High-Speed Facial Recognition.
                                </p>
                            </div>

                            {/* Feature 2 */}
                            <div className="service-card" style={{ padding: "2.5rem" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "1.2rem" }}>
                                    <div className="icon-wrapper" style={{ width: "50px", height: "50px", flexShrink: 0, background: "rgba(37, 99, 235, 0.1)", color: "var(--primary-blue)" }}>
                                        <i className="ph ph-scroll" style={{ fontSize: "1.5rem" }}></i>
                                    </div>
                                    <h4 style={{ fontSize: "1.25rem", fontWeight: "700" }}>Real-Time Audit Logs</h4>
                                </div>
                                <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
                                    Maintain comprehensive records of every entry event. Identify who entered which door and at what precise moment.
                                </p>
                            </div>

                            {/* Feature 3 */}
                            <div className="service-card" style={{ padding: "2.5rem" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "1.2rem" }}>
                                    <div className="icon-wrapper" style={{ width: "50px", height: "50px", flexShrink: 0, background: "rgba(14, 165, 233, 0.1)", color: "var(--primary-cyan)" }}>
                                        <i className="ph ph-shield-check" style={{ fontSize: "1.5rem" }}></i>
                                    </div>
                                    <h4 style={{ fontSize: "1.25rem", fontWeight: "700" }}>Smart Integration</h4>
                                </div>
                                <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
                                    Integrated video verification with CCTV and emergency fail-safe unlocking synchronized with your fire alarm systems.
                                </p>
                            </div>

                            {/* Feature 4 */}
                            <div className="service-card" style={{ padding: "2.5rem" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "1.2rem" }}>
                                    <div className="icon-wrapper" style={{ width: "50px", height: "50px", flexShrink: 0, background: "rgba(37, 99, 235, 0.1)", color: "var(--primary-blue)" }}>
                                        <i className="ph ph-calendar" style={{ fontSize: "1.5rem" }}></i>
                                    </div>
                                    <h4 style={{ fontSize: "1.25rem", fontWeight: "700" }}>Dynamic Scheduling</h4>
                                </div>
                                <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
                                    Set complex time-based and role-based access rules. Grant staff access only during working hours automatically.
                                </p>
                            </div>

                            {/* Feature 5 */}
                            <div className="service-card" style={{ padding: "2.5rem" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "1.2rem" }}>
                                    <div className="icon-wrapper" style={{ width: "50px", height: "50px", flexShrink: 0, background: "rgba(14, 165, 233, 0.1)", color: "var(--primary-cyan)" }}>
                                        <i className="ph ph-cloud" style={{ fontSize: "1.5rem" }}></i>
                                    </div>
                                    <h4 style={{ fontSize: "1.25rem", fontWeight: "700" }}>Cloud Management</h4>
                                </div>
                                <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
                                    Manage users, view logs, and lock/unlock doors remotely from any secure web interface or mobile dashboard.
                                </p>
                            </div>

                            {/* Feature 6 */}
                            <div className="service-card" style={{ padding: "2.5rem" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "1.2rem" }}>
                                    <div className="icon-wrapper" style={{ width: "50px", height: "50px", flexShrink: 0, background: "rgba(37, 99, 235, 0.1)", color: "var(--primary-blue)" }}>
                                        <i className="ph ph-user-focus" style={{ fontSize: "1.5rem" }}></i>
                                    </div>
                                    <h4 style={{ fontSize: "1.25rem", fontWeight: "700" }}>Anti-Passback Security</h4>
                                </div>
                                <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
                                    Prevent unauthorized entry reuse and tailgating with sophisticated logic designed for high-traffic environments.
                                </p>
                            </div>

                        </div>

                        <div style={{ marginTop: "4rem", textAlign: "center" }}>
                            <Link href="/#contact" className="btn btn-primary btn-lg">
                                Secure Your Doors Today <i className="ph ph-arrow-right"></i>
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
                                    { title: "Keyless Convenience", desc: "No more lost keys. Use biometrics, mobile apps, or secure cards for entry." },
                                    { title: "Anti-Tamper Protection", desc: "Instant high-decibel alarms and mobile alerts if any lock is tampered with or forced." },
                                    { title: "Zone-Based Restrictions", desc: "Restrict sensitive areas like server rooms to specific authorized personnel only." },
                                    { title: "Emergency Lockdown", desc: "Instant building-wide lockdown or evacuation release from a single command." }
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
                                    { icon: "ph-user-focus", label: "Face Recognition" },
                                    { icon: "ph-fingerprint", label: "Optical Biometrics" },
                                    { icon: "ph-identification-card", label: "Mifare DESFire" },
                                    { icon: "ph-broadcast", label: "NFC & Bluetooth" },
                                    { icon: "ph-lock-keyhole", label: "Magnetic Locks" },
                                    { icon: "ph-cloud", label: "Cloud Dashboard" }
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
                                We partner with global leaders like <strong>Hikvision</strong> and <strong>ZKTeco</strong> to deploy enterprise-grade digital locking hardware designed for maximum durability.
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
                                    Smart door locks significantly reduce the long-term overhead costs of physical keys and security personnel. Investment is based on:
                                </p>
                                <ul style={{ marginTop: "1rem", color: "var(--text-muted)", listStyleType: "disc", paddingLeft: "1.2rem" }}>
                                    <li>Total number of entry/exit points (doors, turnstiles, gates)</li>
                                    <li>Type of credentials (Biometric vs RFID Card)</li>
                                    <li>Time & Attendance software integration requirements</li>
                                </ul>
                                <p style={{ marginTop: "1rem", fontWeight: "600", color: "var(--text-primary)" }}>
                                    Eliminate 100% of physical key replacement costs and unauthorized entries.
                                </p>
                            </div>

                            {/* Timeline */}
                            <div style={{ borderLeft: "4px solid var(--primary-blue)", paddingLeft: "2rem" }}>
                                <h3 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>Timeline</h3>
                                <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
                                    <div style={{ display: "flex", gap: "1rem" }}>
                                        <div style={{ background: "var(--primary-blue)", color: "white", width: "24px", height: "24px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: "0.75rem", fontWeight: "bold" }}>1</div>
                                        <div>
                                            <strong>Day 01: Door & Lock Audit</strong>
                                            <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Evaluating door types and lock requirements for every entry point.</p>
                                        </div>
                                    </div>
                                    <div style={{ display: "flex", gap: "1rem" }}>
                                        <div style={{ background: "var(--primary-blue)", color: "white", width: "24px", height: "24px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: "0.75rem", fontWeight: "bold" }}>2</div>
                                        <div>
                                            <strong>Day 02-03: Hardware Mounting</strong>
                                            <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Installing maglocks, readers, and controllers across the building.</p>
                                        </div>
                                    </div>
                                    <div style={{ display: "flex", gap: "1rem" }}>
                                        <div style={{ background: "var(--primary-blue)", color: "white", width: "24px", height: "24px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: "0.75rem", fontWeight: "bold" }}>3</div>
                                        <div>
                                            <strong>Day 04: Software Setup & Enrollment</strong>
                                            <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Enrolling users and training staff on management dashboard.</p>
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
