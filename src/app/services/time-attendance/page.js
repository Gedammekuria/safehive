"use client";

import { useEffect } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";

export default function TimeAttendanceServicePage() {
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
                            Time & <span className="text-gradient">Attendance</span>
                        </h1>
                        <p style={{ fontSize: "1.2rem", color: "var(--text-muted)", maxWidth: "800px", margin: "0 auto" }}>
                            Eliminate manual paperwork and &quot;buddy punching&quot; with automated workforce management. Accurate, real-time tracking for modern businesses.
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
                                        <i className="ph ph-user-focus" style={{ fontSize: "1.5rem" }}></i>
                                    </div>
                                    <h4 style={{ fontSize: "1.25rem", fontWeight: "700" }}>Biometric Precision</h4>
                                </div>
                                <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
                                    State-of-the-art facial recognition and fingerprint scanning ensures that only the actual employee can clock in, eliminating time theft.
                                </p>
                            </div>

                            {/* Feature 2 */}
                            <div className="service-card" style={{ padding: "2.5rem" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "1.2rem" }}>
                                    <div className="icon-wrapper" style={{ width: "50px", height: "50px", flexShrink: 0, background: "rgba(37, 99, 235, 0.1)", color: "var(--primary-blue)" }}>
                                        <i className="ph ph-cloud" style={{ fontSize: "1.5rem" }}></i>
                                    </div>
                                    <h4 style={{ fontSize: "1.25rem", fontWeight: "700" }}>Cloud Reporting</h4>
                                </div>
                                <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
                                    Access attendance logs from anywhere via a secure web dashboard. Generate daily, weekly, or monthly reports with a single click.
                                </p>
                            </div>

                            {/* Feature 3 */}
                            <div className="service-card" style={{ padding: "2.5rem" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "1.2rem" }}>
                                    <div className="icon-wrapper" style={{ width: "50px", height: "50px", flexShrink: 0, background: "rgba(14, 165, 233, 0.1)", color: "var(--primary-cyan)" }}>
                                        <i className="ph ph-calculator" style={{ fontSize: "1.5rem" }}></i>
                                    </div>
                                    <h4 style={{ fontSize: "1.25rem", fontWeight: "700" }}>Payroll Integration</h4>
                                </div>
                                <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
                                    Export data seamlessly into your existing payroll software, significantly reducing administrative overhead and human calculation errors.
                                </p>
                            </div>

                            {/* Feature 4 */}
                            <div className="service-card" style={{ padding: "2.5rem" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "1.2rem" }}>
                                    <div className="icon-wrapper" style={{ width: "50px", height: "50px", flexShrink: 0, background: "rgba(37, 99, 235, 0.1)", color: "var(--primary-blue)" }}>
                                        <i className="ph ph-device-mobile" style={{ fontSize: "1.5rem" }}></i>
                                    </div>
                                    <h4 style={{ fontSize: "1.25rem", fontWeight: "700" }}>Mobile App Support</h4>
                                </div>
                                <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
                                    Employees can view their own schedules and hours, while managers can approve leave requests directly through the mobile application.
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
                                    { title: "100% Data Accuracy", desc: "Digital verification prevents manual errors and disputes over working hours." },
                                    { title: "Automated Overtime Calc", desc: "System automatically calculates late arrivals, early exits, and overtime." },
                                    { title: "Shift Management", desc: "Easily manage complex rotating shifts and multiple branch locations." },
                                    { title: "Live Dashboard", desc: "See exactly who is currently on-site or off-site at any given moment." }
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
                                    { icon: "ph-user-focus", label: "Face ID 2.0" },
                                    { icon: "ph-fingerprint", label: "SilkID Biosensor" },
                                    { icon: "ph-database", label: "SQL Data Storage" },
                                    { icon: "ph-shield-check", label: "AES Encryption" },
                                    { icon: "ph-broadcast", label: "Push Data Tech" },
                                    { icon: "ph-wifi-high", label: "Wireless Sync" }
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
                                We deploy enterprise-grade hardware from <strong>ZKTeco</strong> and <strong>Hikvision</strong>, optimized for performance and longevity.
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
                                    Time & Attendance systems provide the fastest ROI by eliminating payroll leaks. Investment is based on:
                                </p>
                                <ul style={{ marginTop: "1rem", color: "var(--text-muted)", listStyleType: "disc", paddingLeft: "1.2rem" }}>
                                    <li>Number of employees to be enrolled</li>
                                    <li>Total number of entry/exit devices needed</li>
                                    <li>Complexity of shift logic and reporting requirements</li>
                                </ul>
                                <p style={{ marginTop: "1rem", fontWeight: "600", color: "var(--text-primary)" }}>
                                    Reduce HR administrative time by up to 70% in the first month.
                                </p>
                            </div>

                            {/* Timeline */}
                            <div style={{ borderLeft: "4px solid var(--primary-blue)", paddingLeft: "2rem" }}>
                                <h3 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>Timeline</h3>
                                <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
                                    <div style={{ display: "flex", gap: "1rem" }}>
                                        <div style={{ background: "var(--primary-blue)", color: "white", width: "24px", height: "24px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: "0.75rem", fontWeight: "bold" }}>1</div>
                                        <div>
                                            <strong>Day 01: Requirement Audit</strong>
                                            <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Analyzing shift patterns and employee count for hardware selection.</p>
                                        </div>
                                    </div>
                                    <div style={{ display: "flex", gap: "1rem" }}>
                                        <div style={{ background: "var(--primary-blue)", color: "white", width: "24px", height: "24px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: "0.75rem", fontWeight: "bold" }}>2</div>
                                        <div>
                                            <strong>Day 02: Hardware Setup</strong>
                                            <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Mounting devices and connecting them to the local network.</p>
                                        </div>
                                    </div>
                                    <div style={{ display: "flex", gap: "1rem" }}>
                                        <div style={{ background: "var(--primary-blue)", color: "white", width: "24px", height: "24px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: "0.75rem", fontWeight: "bold" }}>3</div>
                                        <div>
                                            <strong>Day 03: Software & Enrollment</strong>
                                            <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Configuring shift logic and enrolling staff biometrics.</p>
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
                    <p>At Safehive, your productivity is our priority. <br />Advanced Technology • Professional Service • Lasting Efficiency</p>
                </div>
            </footer>
        </>
    );
}
