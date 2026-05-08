"use client";

import { useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/Navbar";

export default function CCTVServicePage() {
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
                <div className="glow-orb orb-1" style={{ top: "10%", left: "5%" }}></div>
                <div className="grid-pattern"></div>
            </div>

            <section style={{ paddingTop: "10rem", minHeight: "100vh", paddingBottom: "5rem" }}>
                <div className="container">

                    {/* Header */}
                    <div className="section-header text-center" style={{ marginBottom: "5rem" }}>
                        <h1 style={{ fontSize: "3.5rem", fontFamily: "var(--font-heading)", marginBottom: "1rem" }}>
                            CCTV Camera <span className="text-gradient">Systems</span>
                        </h1>
                        <p style={{ fontSize: "1.2rem", color: "var(--text-muted)", maxWidth: "800px", margin: "0 auto" }}>
                            Experience the power of next-generation surveillance. Safehive provides both <strong>robust wired</strong> and <strong>high-performance wireless</strong> camera systems, ensuring a seamless fit for any environment.
                        </p>
                    </div>

                    {/* Key Features Section */}

                    {/* Key Modern Features - Redesigned Grid */}
                    <div style={{ marginBottom: "6rem" }}>
                        <div className="section-header text-center" style={{ marginBottom: "4rem" }}>
                            <h2 style={{ fontSize: "2.5rem", fontFamily: "var(--font-heading)" }}>
                                Key <span className="text-gradient">Features</span>
                            </h2>
                            <p style={{ fontSize: "1.1rem", color: "var(--text-muted)", maxWidth: "700px", margin: "1rem auto 0" }}>
                                Safehive installs cutting-edge systems far beyond basic recording. Enhance your security posture with active intelligence.
                            </p>
                        </div>

                        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(350px, 1fr))", gap: "2.5rem" }}>

                            {/* Feature 1: 4K */}
                            <div className="service-card" style={{ padding: "2.5rem" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "1.2rem" }}>
                                    <div className="icon-wrapper" style={{ width: "50px", height: "50px", flexShrink: 0, background: "rgba(14, 165, 233, 0.1)", color: "var(--primary-cyan)" }}>
                                        <i className="ph ph-monitor" style={{ fontSize: "1.5rem" }}></i>
                                    </div>
                                    <h4 style={{ fontSize: "1.25rem", fontWeight: "700" }}>4K Ultra HD Resolution</h4>
                                </div>
                                <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
                                    Pristine pixel density for absolute forensic evidence. Zoom in with incredible clarity without losing vital facial details or license plate numbers.
                                </p>
                            </div>

                            {/* Feature 2: AI Analytics */}
                            <div className="service-card" style={{ padding: "2.5rem" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "1.2rem" }}>
                                    <div className="icon-wrapper" style={{ width: "50px", height: "50px", flexShrink: 0, background: "rgba(37, 99, 235, 0.1)", color: "var(--primary-blue)" }}>
                                        <i className="ph ph-brain" style={{ fontSize: "1.5rem" }}></i>
                                    </div>
                                    <h4 style={{ fontSize: "1.25rem", fontWeight: "700" }}>AI-Powered Analytics</h4>
                                </div>
                                <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
                                    Intelligent motion detection, facial recognition, and object tracking. Eliminate false alarms and receive alerts only for what truly matters.
                                </p>
                            </div>

                            {/* Feature 3: Night Vision */}
                            <div className="service-card" style={{ padding: "2.5rem" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "1.2rem" }}>
                                    <div className="icon-wrapper" style={{ width: "50px", height: "50px", flexShrink: 0, background: "rgba(14, 165, 233, 0.1)", color: "var(--primary-cyan)" }}>
                                        <i className="ph ph-moon" style={{ fontSize: "1.5rem" }}></i>
                                    </div>
                                    <h4 style={{ fontSize: "1.25rem", fontWeight: "700" }}>Starlight Night Vision</h4>
                                </div>
                                <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
                                    Superior low-light technology that turns total darkness into clear color images, ensuring your property is protected 24 hours a day.
                                </p>
                            </div>

                            {/* Feature 4: Remote Access */}
                            <div className="service-card" style={{ padding: "2.5rem" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "1.2rem" }}>
                                    <div className="icon-wrapper" style={{ width: "50px", height: "50px", flexShrink: 0, background: "rgba(37, 99, 235, 0.1)", color: "var(--primary-blue)" }}>
                                        <i className="ph ph-device-mobile" style={{ fontSize: "1.5rem" }}></i>
                                    </div>
                                    <h4 style={{ fontSize: "1.25rem", fontWeight: "700" }}>Instant Remote Access</h4>
                                </div>
                                <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
                                    Live stream your cameras and playback recorded footage directly from your smartphone or tablet, anywhere in the world.
                                </p>
                            </div>

                            {/* Feature 5: Integration */}
                            <div className="service-card" style={{ padding: "2.5rem" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "1.2rem" }}>
                                    <div className="icon-wrapper" style={{ width: "50px", height: "50px", flexShrink: 0, background: "rgba(14, 165, 233, 0.1)", color: "var(--primary-cyan)" }}>
                                        <i className="ph ph-link-simple" style={{ fontSize: "1.5rem" }}></i>
                                    </div>
                                    <h4 style={{ fontSize: "1.25rem", fontWeight: "700" }}>Unified Integration</h4>
                                </div>
                                <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
                                    Seamlessly connect your CCTV with intrusion alarms and access control for a unified, impenetrable security ecosystem.
                                </p>
                            </div>

                            {/* Feature 6: Weatherproof */}
                            <div className="service-card" style={{ padding: "2.5rem" }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "1.5rem", marginBottom: "1.2rem" }}>
                                    <div className="icon-wrapper" style={{ width: "50px", height: "50px", flexShrink: 0, background: "rgba(37, 99, 235, 0.1)", color: "var(--primary-blue)" }}>
                                        <i className="ph ph-shield-checkered" style={{ fontSize: "1.5rem" }}></i>
                                    </div>
                                    <h4 style={{ fontSize: "1.25rem", fontWeight: "700" }}>Industrial Weatherproofing</h4>
                                </div>
                                <p style={{ color: "var(--text-muted)", fontSize: "0.95rem" }}>
                                    IP67 rated enclosures and vandal-resistant designs built to withstand extreme Ethiopian weather and physical tampering.
                                </p>
                            </div>

                        </div>

                        <div style={{ marginTop: "4rem", textAlign: "center" }}>
                            <Link href="/#contact" className="btn btn-primary btn-lg">
                                Get Your Free Site Assessment Today <i className="ph ph-arrow-right"></i>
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
                                    { title: "Complete Coverage", desc: "Strategically placed 4K cameras ensuring zero blind spots across your premises." },
                                    { title: "24/7 Remote Monitoring", desc: "Live access to your security feeds from any smartphone or tablet worldwide." },
                                    { title: "Secure Local & Cloud Storage", desc: "Weeks of recorded footage stored locally with encrypted cloud backups." },
                                    { title: "Instant AI Alerts", desc: "Push notifications for human or vehicle detection, ignoring false triggers." }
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
                                    { icon: "ph-cpu", label: "AI Deep Learning" },
                                    { icon: "ph-eye", label: "Starlight Imaging" },
                                    { icon: "ph-database", label: "H.265+ Compression" },
                                    { icon: "ph-broadcast", label: "WDR & DNR Tech" },
                                    { icon: "ph-shield-plus", label: "Cyber Security" },
                                    { icon: "ph-infinity", label: "Edge Computing" }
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
                                We partner with global leaders like <strong>Hikvision</strong> and <strong>Dahua</strong> to bring you the most resilient hardware on the market.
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
                                    Security is an investment in your property&apos;s longevity and safety. Our solutions are custom-quoted based on:
                                </p>
                                <ul style={{ marginTop: "1rem", color: "var(--text-muted)", listStyleType: "disc", paddingLeft: "1.2rem" }}>
                                    <li>Site size and complexity of wiring</li>
                                    <li>Number of cameras and storage duration</li>
                                    <li>Integration requirements with other systems</li>
                                </ul>
                                <p style={{ marginTop: "1rem", fontWeight: "600", color: "var(--text-primary)" }}>
                                    Save up to 30% in potential loss prevention within the first year.
                                </p>
                            </div>

                            {/* Timeline */}
                            <div style={{ borderLeft: "4px solid var(--primary-blue)", paddingLeft: "2rem" }}>
                                <h3 style={{ fontSize: "1.5rem", marginBottom: "1rem" }}>Timeline</h3>
                                <div style={{ display: "flex", flexDirection: "column", gap: "1.2rem" }}>
                                    <div style={{ display: "flex", gap: "1rem" }}>
                                        <div style={{ background: "var(--primary-blue)", color: "white", width: "24px", height: "24px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: "0.75rem", fontWeight: "bold" }}>1</div>
                                        <div>
                                            <strong>Day 01: Site Survey & Planning</strong>
                                            <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Identifying key entry points and blind spots.</p>
                                        </div>
                                    </div>
                                    <div style={{ display: "flex", gap: "1rem" }}>
                                        <div style={{ background: "var(--primary-blue)", color: "white", width: "24px", height: "24px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: "0.75rem", fontWeight: "bold" }}>2</div>
                                        <div>
                                            <strong>Day 02-03: Installation & Configuration</strong>
                                            <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Professional mounting, cabling, and software setup.</p>
                                        </div>
                                    </div>
                                    <div style={{ display: "flex", gap: "1rem" }}>
                                        <div style={{ background: "var(--primary-blue)", color: "white", width: "24px", height: "24px", borderRadius: "50%", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0, fontSize: "0.75rem", fontWeight: "bold" }}>3</div>
                                        <div>
                                            <strong>Day 04: Testing & Handover</strong>
                                            <p style={{ fontSize: "0.85rem", color: "var(--text-muted)" }}>Final testing, app setup, and staff training.</p>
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
