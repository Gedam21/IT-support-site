import React from 'react';
import { motion } from 'framer-motion';

const projects = [
    {
        id: 1,
        title: "Modern Office Network",
        category: "Networking",
        gradient: "linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%)",
        image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&q=80&w=800",
        icon: "🌐",
        accent: "#00d4ff"
    },
    {
        id: 2,
        title: "Smart Home Security",
        category: "CCTV",
        gradient: "linear-gradient(135deg, #0d0d0d 0%, #1a0a2e 50%, #2d1b69 100%)",
        image: "https://images.unsplash.com/photo-1557597774-9d273605dfa9?auto=format&fit=crop&q=80&w=800",
        icon: "📷",
        accent: "#a855f7"
    },
    {
        id: 3,
        title: "Industrial Wiring",
        category: "Electrical",
        gradient: "linear-gradient(135deg, #1a0a00 0%, #2d1500 50%, #4a2800 100%)",
        image: "https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800",
        icon: "⚡",
        accent: "#f59e0b"
    },
    {
        id: 4,
        title: "Corporate E-commerce",
        category: "Web Dev",
        gradient: "linear-gradient(135deg, #0a1628 0%, #1e3a5f 50%, #0a2d4a 100%)",
        image: "https://images.unsplash.com/photo-1498050108023-c5249f4df085?auto=format&fit=crop&q=80&w=800",
        icon: "💻",
        accent: "#3b82f6"
    },
    {
        id: 5,
        title: "Brand Identity - TechX",
        category: "Logo Design",
        gradient: "linear-gradient(135deg, #1a0a1a 0%, #3d1a3d 50%, #6b21a8 100%)",
        image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=800",
        icon: "🎨",
        accent: "#ec4899"
    },
    {
        id: 6,
        title: "Promotional Video - Aero",
        category: "Video Editing",
        gradient: "linear-gradient(135deg, #0a1a0a 0%, #1a3a1a 50%, #14532d 100%)",
        image: "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&q=80&w=800",
        icon: "🎬",
        accent: "#22c55e"
    },
];

const Projects = ({ theme }) => {
    return (
        <div className="projects-page" style={{
            padding: '8rem 0',
            minHeight: '100vh',
            background: theme === 'light'
                ? `linear-gradient(rgba(255,255,255,0.88), rgba(255,255,255,0.88)), url('https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=1920')`
                : `linear-gradient(rgba(18,18,18,0.92), rgba(18,18,18,0.92)), url('https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=1920')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
            color: theme === 'light' ? 'inherit' : '#f0f0f0'
        }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h2 style={{ fontSize: '3rem', color: 'var(--primary)', marginBottom: '1rem' }}>Our Recent Projects</h2>
                    <p style={{ color: theme === 'light' ? '#444' : '#ccc', fontSize: '1.2rem' }}>A showcase of our commitment to quality and technical precision.</p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                    {projects.map((project) => (
                        <motion.div
                            key={project.id}
                            whileHover={{ y: -10, scale: 1.02 }}
                            style={{
                                background: theme === 'light' ? 'rgba(255,255,255,0.6)' : 'rgba(30,30,30,0.6)',
                                backdropFilter: 'blur(12px)',
                                border: theme === 'light' ? '1px solid rgba(0,0,0,0.05)' : '1px solid rgba(255,255,255,0.05)',
                                borderRadius: '24px',
                                overflow: 'hidden',
                                boxShadow: theme === 'light' ? '0 10px 30px rgba(0,0,0,0.05)' : '0 15px 40px rgba(0,0,0,0.3)',
                                transition: 'all 0.4s ease',
                                position: 'relative'
                            }}
                        >
                            {/* Image Banner with Overlay */}
                            <div style={{
                                height: '240px',
                                background: `linear-gradient(rgba(0,0,0,0.3), rgba(0,0,0,0.6)), url(${project.image}) center/cover no-repeat`,
                                display: 'flex',
                                flexDirection: 'column',
                                alignItems: 'center',
                                justifyContent: 'center',
                                position: 'relative',
                                overflow: 'hidden'
                            }}>
                                {/* Decorative circles */}
                                <div style={{
                                    position: 'absolute',
                                    width: '200px',
                                    height: '200px',
                                    borderRadius: '50%',
                                    border: `2px solid ${project.accent}33`,
                                    top: '-50px',
                                    right: '-50px',
                                    pointerEvents: 'none'
                                }} />
                                <div style={{
                                    position: 'absolute',
                                    width: '120px',
                                    height: '120px',
                                    borderRadius: '50%',
                                    border: `2px solid ${project.accent}55`,
                                    bottom: '-30px',
                                    left: '-30px',
                                    pointerEvents: 'none'
                                }} />
                                {/* Icon */}
                                <div style={{
                                    fontSize: '4.5rem',
                                    filter: 'drop-shadow(0 4px 15px rgba(0,0,0,0.6))',
                                    zIndex: 1,
                                    lineHeight: 1
                                }}>
                                    {project.icon}
                                </div>
                                {/* Category Badge Over Image */}
                                <span style={{
                                    position: 'absolute',
                                    top: '1rem',
                                    left: '1rem',
                                    backgroundColor: project.accent,
                                    color: 'white',
                                    padding: '0.3rem 0.8rem',
                                    borderRadius: '4px',
                                    fontSize: '0.75rem',
                                    fontWeight: 800,
                                    textTransform: 'uppercase',
                                    zIndex: 2,
                                    boxShadow: '0 4px 10px rgba(0,0,0,0.3)'
                                }}>
                                    {project.category}
                                </span>
                                {/* Accent line */}
                                <div style={{
                                    position: 'absolute',
                                    bottom: 0,
                                    left: 0,
                                    right: 0,
                                    height: '4px',
                                    background: `linear-gradient(90deg, transparent, ${project.accent}, transparent)`
                                }} />
                            </div>

                            <div style={{ padding: '1.5rem 2rem', textAlign: 'center' }}>
                                <h3 style={{ fontSize: '1.5rem', fontWeight: 800, color: theme === 'light' ? '#1a1a1a' : '#f0f0f0', marginBottom: '0.5rem' }}>{project.title}</h3>
                                <div style={{ width: '40px', height: '2px', backgroundColor: project.accent, margin: '0.8rem auto' }} />
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Projects;
