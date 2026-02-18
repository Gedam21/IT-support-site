import React from 'react';
import { motion } from 'framer-motion';
import { Users, Award, ShieldCheck, Heart } from 'lucide-react';

const About = ({ theme }) => {
    return (
        <div className="about-page" style={{
            padding: '8rem 0',
            background: theme === 'light'
                ? `linear-gradient(rgba(255,255,255,0.85), rgba(255,255,255,0.85)), url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1920')`
                : `linear-gradient(rgba(18,18,18,0.88), rgba(18,18,18,0.88)), url('https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1920')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
            minHeight: '100vh',
            color: theme === 'light' ? 'inherit' : '#f0f0f0'
        }}>
            <div className="container">
                {/* Intro */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '4rem', alignItems: 'center', marginBottom: '6rem' }}>
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        style={{
                            padding: '2.5rem',
                            borderRadius: '24px',
                            background: theme === 'light' ? 'rgba(255,255,255,0.6)' : 'rgba(30,30,30,0.6)',
                            backdropFilter: 'blur(10px)',
                            border: theme === 'light' ? '1px solid rgba(0,0,0,0.05)' : '1px solid rgba(255,255,255,0.05)',
                        }}
                    >
                        <h2 style={{ fontSize: '3rem', color: 'var(--primary)', marginBottom: '1.5rem' }}>About NewScope IT Support</h2>
                        <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem', color: theme === 'light' ? '#444' : '#ccc' }}>
                            Founded with the vision to bridge the gap between complex technology and end-users, NewScope has grown into a multi-disciplinary support company serving hundreds of clients in Addis Ababa and beyond.
                        </p>
                        <p style={{ fontSize: '1.1rem', color: theme === 'light' ? '#444' : '#ccc' }}>
                            We specialize in providing integrated IT and Electrical solutions, ensuring that your infrastructure is not only modern but also safe and efficient. Our team consists of certified engineers and creative professionals dedicated to your success.
                        </p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        whileHover={{ scale: 1.02 }}
                        transition={{ duration: 0.8 }}
                        style={{
                            height: '450px',
                            background: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.6)), url('https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=1200')`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            borderRadius: '24px',
                            display: 'flex',
                            flexDirection: 'column',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'white',
                            fontSize: '1.8rem',
                            fontWeight: 800,
                            textAlign: 'center',
                            padding: '3rem',
                            position: 'relative',
                            overflow: 'hidden',
                            boxShadow: '0 25px 50px rgba(0,0,0,0.4)',
                            transition: 'box-shadow 0.3s ease'
                        }}
                    >
                        <span style={{ position: 'relative', zIndex: 1, textShadow: '0 4px 15px rgba(0,0,0,0.6)' }}>
                            Empowering Your Business <br />
                            Through Technological <br />
                            Innovation
                        </span>
                        {/* Decorative Gradient Overlay */}
                        <div style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            right: 0,
                            bottom: 0,
                            background: 'linear-gradient(45deg, rgba(0, 74, 173, 0.2), transparent)',
                            pointerEvents: 'none'
                        }} />
                    </motion.div>
                </div>

                {/* Stats/Features */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
                    {[
                        { icon: <Users size={32} />, label: "Expert Team", value: "15+" },
                        { icon: <Award size={32} />, label: "Years Experience", value: "8+" },
                        { icon: <ShieldCheck size={32} />, label: "Success Rate", value: "100%" },
                        { icon: <Heart size={32} />, label: "Happy Clients", value: "500+" },
                    ].map((stat, i) => (
                        <div key={i} style={{
                            textAlign: 'center',
                            padding: '2rem',
                            background: theme === 'light' ? 'rgba(248,249,250,0.7)' : 'rgba(30,30,30,0.7)',
                            backdropFilter: 'blur(8px)',
                            border: theme === 'light' ? '1px solid rgba(0,0,0,0.05)' : '1px solid rgba(255,255,255,0.05)',
                            borderRadius: '16px'
                        }}>
                            <div style={{ color: 'var(--primary)', marginBottom: '1rem', display: 'flex', justifyContent: 'center' }}>{stat.icon}</div>
                            <h3 style={{ fontSize: '2.5rem', color: 'var(--primary)' }}>{stat.value}</h3>
                            <p style={{ color: theme === 'light' ? '#666' : '#aaa', fontWeight: 600 }}>{stat.label}</p>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default About;
