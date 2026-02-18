import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Target, Eye, Rocket, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const slides = [
    {
        id: 1,
        bgStyle: {
            backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.6)), url(/cctv.jpg)`,
            backgroundColor: "#0d1b4b",
        },
        accent: "#4e73df",
        title: "Advanced CCTV & Security Systems",
        subtitle: "Protect what matters most with professional surveillance solutions tailored for your home and business.",
        cta: "Explore Security Services"
    },
    {
        id: 2,
        bgStyle: {
            backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.6)), url(/networking.jpg)`,
            backgroundColor: "#0a2e1f",
        },
        accent: "#1cc88a",
        title: "Robust Networking Infrastructure",
        subtitle: "High-speed fiber optics, Wi-Fi optimization, and enterprise-grade network solutions for seamless connectivity.",
        cta: "View Networking Solutions"
    },
    {
        id: 3,
        bgStyle: {
            backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.6)), url(/websie.jpg)`,
            backgroundColor: "#2d0a0a",
        },
        accent: "#e74a3b",
        title: "Modern Website Development",
        subtitle: "Stunning, responsive websites built with React and modern technologies to grow your online presence.",
        cta: "See Our Web Projects"
    },
    {
        id: 4,
        bgStyle: {
            backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.6)), url(https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=1920&q=80)`,
            backgroundColor: "#2d1500",
        },
        accent: "#fd7e14",
        title: "Expert Electrical Installation",
        subtitle: "Certified electricians for residential, commercial, and industrial wiring and maintenance projects.",
        cta: "Get Electrical Services"
    },
    {
        id: 5,
        bgStyle: {
            backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.6)), url(/marketing.jpg)`,
            backgroundColor: "#1a0a3d",
        },
        accent: "#8b5cf6",
        title: "Digital Marketing & Branding",
        subtitle: "Grow your business with SEO, social media management, and creative brand identity design.",
        cta: "Boost Your Brand"
    },
    {
        id: 6,
        bgStyle: {
            backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.6)), url(/finger-print.jpg)`,
            backgroundColor: "#0a2030",
        },
        accent: "#36b9cc",
        title: "Biometric Attendance Systems",
        subtitle: "Streamline your workforce management with advanced fingerprint and facial recognition technology.",
        cta: "View Biometric Solutions"
    },
    {
        id: 7,
        bgStyle: {
            backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.6)), url(/fire-alarm.jpg)`,
            backgroundColor: "#2d1a00",
        },
        accent: "#f6c23e",
        title: "Smart Fire & Door Alarms",
        subtitle: "Secure your premises with intelligent fire detection and integrated access control systems.",
        cta: "Explore Safety Systems"
    },
    {
        id: 8,
        bgStyle: {
            backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.6)), url(/editing.jpg)`,
            backgroundColor: "#1a1a2e",
        },
        accent: "#a0a0c0",
        title: "Professional Video Editing",
        subtitle: "Transform your raw footage into cinematic stories with our expert post-production services.",
        cta: "See Video Services"
    },
    {
        id: 9,
        bgStyle: {
            backgroundImage: `linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.6)), url(/logo.jpg)`,
            backgroundColor: "#2d0a2d",
        },
        accent: "#e91e8c",
        title: "Creative Logo & Brand Design",
        subtitle: "Craft a unique identity for your business with logos that resonate and stay memorable.",
        cta: "Start Your Brand"
    },
];

const Home = ({ theme }) => {
    const [current, setCurrent] = useState(0);
    const [direction, setDirection] = useState(1);

    // Auto-advance every 5 seconds
    useEffect(() => {
        const timer = setInterval(() => {
            setDirection(1);
            setCurrent(prev => (prev + 1) % slides.length);
        }, 5000);
        return () => clearInterval(timer);
    }, []);

    const goTo = (index) => {
        setDirection(index > current ? 1 : -1);
        setCurrent(index);
    };

    const prev = () => {
        setDirection(-1);
        setCurrent(prev => (prev - 1 + slides.length) % slides.length);
    };

    const next = () => {
        setDirection(1);
        setCurrent(prev => (prev + 1) % slides.length);
    };

    const slide = slides[current];

    const slideVariants = {
        enter: (dir) => ({ opacity: 0, x: dir > 0 ? 80 : -80 }),
        center: { opacity: 1, x: 0 },
        exit: (dir) => ({ opacity: 0, x: dir > 0 ? -80 : 80 }),
    };

    return (
        <div className="home-page">
            {/* Hero Slideshow */}
            <section style={{
                height: '90vh',
                position: 'relative',
                overflow: 'hidden',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: 'white',
                textAlign: 'center',
            }}>
                {/* Animated Background */}
                <AnimatePresence custom={direction} mode="sync">
                    <motion.div
                        key={slide.id}
                        custom={direction}
                        variants={slideVariants}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.7, ease: 'easeInOut' }}
                        style={{
                            position: 'absolute',
                            inset: 0,
                            ...slide.bgStyle,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            zIndex: 0,
                        }}
                    />
                </AnimatePresence>

                {/* Grid overlay */}
                <div style={{
                    position: 'absolute', inset: 0, zIndex: 1,
                    backgroundImage: `linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
                                      linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px)`,
                    backgroundSize: '40px 40px',
                }} />

                {/* Glow orb */}
                <motion.div
                    key={`orb-${slide.id}`}
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 0.12, scale: 1 }}
                    transition={{ duration: 1 }}
                    style={{
                        position: 'absolute', zIndex: 1,
                        width: '600px', height: '600px',
                        borderRadius: '50%',
                        background: `radial-gradient(circle, ${slide.accent} 0%, transparent 70%)`,
                        top: '50%', left: '50%',
                        transform: 'translate(-50%, -50%)',
                        pointerEvents: 'none'
                    }}
                />

                {/* Slide Content */}
                <div className="container" style={{ position: 'relative', zIndex: 10 }}>
                    <AnimatePresence custom={direction} mode="wait">
                        <motion.div
                            key={`content-${slide.id}`}
                            custom={direction}
                            variants={slideVariants}
                            initial="enter"
                            animate="center"
                            exit="exit"
                            transition={{ duration: 0.6, ease: 'easeInOut' }}
                        >
                            {/* Accent bar */}
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: '80px' }}
                                transition={{ delay: 0.3, duration: 0.5 }}
                                style={{
                                    height: '4px',
                                    background: slide.accent,
                                    borderRadius: '2px',
                                    margin: '0 auto 1.5rem',
                                    boxShadow: `0 0 15px ${slide.accent}`
                                }}
                            />

                            <h1 style={{
                                fontSize: 'clamp(2rem, 5vw, 4rem)',
                                fontWeight: 900,
                                marginBottom: '1.5rem',
                                textShadow: '0 4px 20px rgba(0,0,0,0.4)',
                                lineHeight: 1.2
                            }}>
                                {slide.title}
                            </h1>
                            <p style={{
                                fontSize: 'clamp(1rem, 2vw, 1.4rem)',
                                marginBottom: '2.5rem',
                                maxWidth: '750px',
                                margin: '0 auto 2.5rem',
                                opacity: 0.85,
                                lineHeight: 1.7
                            }}>
                                {slide.subtitle}
                            </p>

                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                whileTap={{ scale: 0.95 }}
                            >
                                <Link
                                    to="/services"
                                    className="btn-primary"
                                    style={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '0.8rem',
                                        fontSize: '1.1rem',
                                        padding: '1rem 2.5rem',
                                        borderRadius: '50px',
                                        background: slide.accent,
                                        boxShadow: `0 8px 25px ${slide.accent}66`,
                                        transition: 'all 0.3s ease'
                                    }}
                                    onMouseEnter={(e) => e.currentTarget.style.background = 'var(--secondary)'}
                                    onMouseLeave={(e) => e.currentTarget.style.background = slide.accent}
                                >
                                    {slide.cta} <ArrowRight size={20} />
                                </Link>
                            </motion.div>
                        </motion.div>
                    </AnimatePresence>
                </div>

                {/* Prev / Next Arrows */}
                <button onClick={prev} style={{
                    position: 'absolute', left: '1.5rem', top: '50%', transform: 'translateY(-50%)',
                    zIndex: 20, background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)',
                    borderRadius: '50%', width: '50px', height: '50px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', color: 'white', backdropFilter: 'blur(4px)',
                    transition: 'background 0.3s'
                }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.3)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
                >
                    <ChevronLeft size={24} />
                </button>
                <button onClick={next} style={{
                    position: 'absolute', right: '1.5rem', top: '50%', transform: 'translateY(-50%)',
                    zIndex: 20, background: 'rgba(255,255,255,0.15)', border: '1px solid rgba(255,255,255,0.3)',
                    borderRadius: '50%', width: '50px', height: '50px',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    cursor: 'pointer', color: 'white', backdropFilter: 'blur(4px)',
                    transition: 'background 0.3s'
                }}
                    onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.3)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}
                >
                    <ChevronRight size={24} />
                </button>

                {/* Dot Indicators */}
                <div style={{
                    position: 'absolute', bottom: '2.5rem', left: '50%', transform: 'translateX(-50%)',
                    display: 'flex', gap: '0.6rem', zIndex: 20
                }}>
                    {slides.map((s, i) => (
                        <button
                            key={i}
                            onClick={() => goTo(i)}
                            style={{
                                width: i === current ? '28px' : '10px',
                                height: '10px',
                                borderRadius: '5px',
                                background: i === current ? slide.accent : 'rgba(255,255,255,0.4)',
                                border: 'none',
                                cursor: 'pointer',
                                transition: 'all 0.4s ease',
                                boxShadow: i === current ? `0 0 10px ${slide.accent}` : 'none'
                            }}
                        />
                    ))}
                </div>

                {/* Bottom fade */}
                <div style={{
                    position: 'absolute', bottom: 0, left: 0, width: '100%', height: '100px',
                    background: theme === 'light'
                        ? 'linear-gradient(to top, #fff, transparent)'
                        : 'linear-gradient(to top, #121212, transparent)',
                    zIndex: 5
                }} />
            </section>

            {/* Mission, Vision, Objective Section */}
            <section className="section-padding" style={{
                position: 'relative',
                background: theme === 'light'
                    ? `linear-gradient(rgba(255,255,255,0.9), rgba(255,255,255,0.9)), url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1920')`
                    : `linear-gradient(rgba(18,18,18,0.92), rgba(18,18,18,0.92)), url('https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&q=80&w=1920')`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
                backgroundAttachment: 'fixed',
            }}>
                <div className="container">
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                        <motion.div
                            whileHover={{ y: -15, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                            className="glass-card" style={{
                                textAlign: 'center',
                                border: theme === 'light' ? '1px solid rgba(0,0,0,0.05)' : '1px solid rgba(255,255,255,0.05)',
                                background: theme === 'light' ? 'rgba(248,249,250,0.6)' : 'rgba(30,30,30,0.6)',
                                backdropFilter: 'blur(10px)',
                                borderRadius: '24px',
                                padding: '3rem 2rem',
                                transition: 'all 0.4s ease'
                            }}>
                            <div style={{ color: 'var(--primary)', marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>
                                <Target size={54} />
                            </div>
                            <h3 style={{ fontSize: '2rem', marginBottom: '1.2rem' }}>Our Mission</h3>
                            <p style={{ fontSize: '1.1rem', opacity: 0.8, color: theme === 'light' ? '#333' : '#ddd' }}>To provide high-quality, reliable, and innovative IT and electrical support services that empower our clients through technology and safety.</p>
                        </motion.div>

                        <motion.div
                            whileHover={{ y: -15, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                            className="glass-card" style={{
                                textAlign: 'center',
                                border: theme === 'light' ? '1px solid rgba(0,0,0,0.05)' : '1px solid rgba(255,255,255,0.05)',
                                background: theme === 'light' ? 'rgba(248,249,250,0.6)' : 'rgba(30,30,30,0.6)',
                                backdropFilter: 'blur(10px)',
                                borderRadius: '24px',
                                padding: '3rem 2rem',
                                transition: 'all 0.4s ease'
                            }}>
                            <div style={{ color: 'var(--secondary)', marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>
                                <Eye size={54} />
                            </div>
                            <h3 style={{ fontSize: '2rem', marginBottom: '1.2rem' }}>Our Vision</h3>
                            <p style={{ fontSize: '1.1rem', opacity: 0.8, color: theme === 'light' ? '#333' : '#ddd' }}>To be the leading technology solution provider in the region, known for our technical excellence, customer satisfaction, and commitment to innovation.</p>
                        </motion.div>

                        <motion.div
                            whileHover={{ y: -15, boxShadow: '0 20px 40px rgba(0,0,0,0.1)' }}
                            className="glass-card" style={{
                                textAlign: 'center',
                                border: theme === 'light' ? '1px solid rgba(0,0,0,0.05)' : '1px solid rgba(255,255,255,0.05)',
                                background: theme === 'light' ? 'rgba(248,249,250,0.6)' : 'rgba(30,30,30,0.6)',
                                backdropFilter: 'blur(10px)',
                                borderRadius: '24px',
                                padding: '3rem 2rem',
                                transition: 'all 0.4s ease'
                            }}>
                            <div style={{ color: 'var(--accent)', marginBottom: '1.5rem', display: 'flex', justifyContent: 'center' }}>
                                <Rocket size={54} />
                            </div>
                            <h3 style={{ fontSize: '2rem', marginBottom: '1.2rem' }}>Our Objectives</h3>
                            <p style={{ fontSize: '1.1rem', opacity: 0.8, color: theme === 'light' ? '#333' : '#ddd' }}>Delivering on-time solutions, maintaining the highest safety standards, and ensuring 100% customer satisfaction through expert consultation and implementation.</p>
                        </motion.div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
