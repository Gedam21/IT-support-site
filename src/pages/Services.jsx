import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useSearchParams } from 'react-router-dom';
import { Camera, Network, Clock, ShieldAlert, Globe, Video, Palette, Megaphone, Zap, X, SearchX } from 'lucide-react';

const services = [
    {
        id: 1,
        title: "CCTV Camera Installation",
        icon: <Camera size={44} />,
        shortDesc: "Advanced surveillance solutions for your security.",
        longDesc: "We provide end-to-end CCTV solutions including analog, IP, and wireless camera systems. Our services include site survey, system design, professional installation, and remote monitoring setup for your smartphones and PCs.",
        color: "#4e73df",
        gradient: "linear-gradient(135deg, #0d1b4b 0%, #1a2d7a 50%, #0f3460 100%)",
        accent: "#4e73df",
        bgImg: "/cctv.jpg"
    },
    {
        id: 2,
        title: "Networking Installation",
        icon: <Network size={44} />,
        shortDesc: "Robust and scalable network infrastructure.",
        longDesc: "From structured cabling (Cat6/Cat7) to high-speed fiber optics, we build networks that last. We specialize in router configuration, firewall setup, Wi-Fi optimization, and server room management for offices and residential buildings.",
        color: "#1cc88a",
        gradient: "linear-gradient(135deg, #0a2e1f 0%, #0d4a32 50%, #065f46 100%)",
        accent: "#1cc88a",
        bgImg: "/networking.jpg"
    },
    {
        id: 3,
        title: "Attendance Machine",
        icon: <Clock size={44} />,
        shortDesc: "Biometric and RFID attendance tracking.",
        longDesc: "Automate your workforce management with our fingerprint, facial recognition, and RFID card attendance systems. We manage installation and integrate the data with your HR and payroll software for seamless operations.",
        color: "#36b9cc",
        gradient: "linear-gradient(135deg, #0a2030 0%, #0e3a4f 50%, #0c4a6e 100%)",
        accent: "#36b9cc",
        bgImg: "/finger-print.jpg"
    },
    {
        id: 4,
        title: "Fire and Door Alarm",
        icon: <ShieldAlert size={44} />,
        shortDesc: "Intelligent safety and access control systems.",
        longDesc: "Protect your assets with our smart fire detection and door alarm systems. We install smoke detectors, heat sensors, and integrated access control (biometric/NFC) to ensure maximum safety for your premises.",
        color: "#f6c23e",
        gradient: "linear-gradient(135deg, #2d1a00 0%, #4a2e00 50%, #7c3a00 100%)",
        accent: "#f6c23e",
        bgImg: "/fire-alarm.jpg"
    },
    {
        id: 5,
        title: "Website Development",
        icon: <Globe size={44} />,
        shortDesc: "Modern, responsive, and high-performing websites.",
        longDesc: "Our web experts build everything from simple landing pages to complex e-commerce platforms. We use latest technologies like React, Next.js, and Node.js to ensure your online presence is fast, secure, and SEO-friendly.",
        color: "#e74a3b",
        gradient: "linear-gradient(135deg, #2d0a0a 0%, #4a1010 50%, #7f1d1d 100%)",
        accent: "#e74a3b",
        bgImg: "/websie.jpg"
    },
    {
        id: 6,
        title: "Video Editing",
        icon: <Video size={44} />,
        shortDesc: "Professional video post-production services.",
        longDesc: "Turn your raw footage into cinematic stories. We offer color grading, sound design, motion graphics, and specialized editing for social media, corporate events, and commercials using industry-standard tools.",
        color: "#858796",
        gradient: "linear-gradient(135deg, #1a1a2e 0%, #2d2d4a 50%, #16213e 100%)",
        accent: "#a0a0c0",
        bgImg: "/editing.jpg"
    },
    {
        id: 7,
        title: "Logo Design",
        icon: <Palette size={44} />,
        shortDesc: "Unique brand identity that stands out.",
        longDesc: "Your logo is the face of your business. Our creative designers craft unique, memorable, and versatile logos that capture your brand essence and resonate with your target audience.",
        color: "#e91e8c",
        gradient: "linear-gradient(135deg, #2d0a2d 0%, #4a1060 50%, #6b21a8 100%)",
        accent: "#e91e8c",
        bgImg: "/logo.jpg"
    },
    {
        id: 8,
        title: "Digital Marketing",
        icon: <Megaphone size={44} />,
        shortDesc: "Strategic online growth and brand awareness.",
        longDesc: "Boost your reach with our comprehensive digital marketing. Services include SEO, Social Media Management (SMM), Pay-Per-Click (PPC) advertising, and content marketing tailored to grow your revenue.",
        color: "#6610f2",
        gradient: "linear-gradient(135deg, #1a0a3d 0%, #2d1060 50%, #4c1d95 100%)",
        accent: "#8b5cf6",
        bgImg: "/marketing.jpg"
    },
    {
        id: 9,
        title: "Electrical Installation",
        icon: <Zap size={44} />,
        shortDesc: "Safe and efficient electrical wiring and maintenance.",
        longDesc: "Certified electrical technicians for residential, commercial, and industrial projects. We handle full building wiring, circuit breaker maintenance, lighting design, and emergency electrical repairs.",
        color: "#fd7e14",
        gradient: "linear-gradient(135deg, #2d1500 0%, #4a2800 50%, #7c3a00 100%)",
        accent: "#fd7e14",
        bgImg: "/installation.jpg"
    }
];

const Services = ({ theme }) => {
    const [selectedService, setSelectedService] = useState(null);
    const [searchParams, setSearchParams] = useSearchParams();
    const query = searchParams.get('q')?.toLowerCase() || '';

    const filteredServices = services.filter(service =>
        service.title.toLowerCase().includes(query) ||
        service.shortDesc.toLowerCase().includes(query) ||
        service.longDesc.toLowerCase().includes(query)
    );

    const clearSearch = () => {
        setSearchParams({});
    };

    return (
        <div className="services-page" style={{
            padding: '8rem 0',
            minHeight: '100vh',
            background: theme === 'light'
                ? `linear-gradient(rgba(255,255,255,0.88), rgba(255,255,255,0.88)), url('https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1920')`
                : `linear-gradient(rgba(18,18,18,0.92), rgba(18,18,18,0.92)), url('https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1920')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
            color: theme === 'light' ? 'inherit' : '#f0f0f0'
        }}>
            <div className="container">
                <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
                    <h2 style={{ fontSize: '3rem', color: 'var(--primary)', marginBottom: '1rem' }}>
                        {query ? `Search Results for "${query}"` : "Our Expert Services"}
                    </h2>
                    <p style={{ fontSize: '1.2rem', color: theme === 'light' ? '#666' : '#aaa', maxWidth: '700px', margin: '0 auto' }}>
                        {query
                            ? `Found ${filteredServices.length} service${filteredServices.length === 1 ? '' : 's'} matching your search.`
                            : "We provide comprehensive IT and Electrical solutions to meet all your technical needs with precision and care."
                        }
                    </p>
                    {query && (
                        <button
                            onClick={clearSearch}
                            style={{
                                marginTop: '1rem',
                                color: 'var(--primary)',
                                background: 'none',
                                border: '1px solid var(--primary)',
                                padding: '0.5rem 1.5rem',
                                borderRadius: '20px',
                                fontWeight: 600
                            }}
                        >
                            Clear Search
                        </button>
                    )}
                </div>

                {filteredServices.length > 0 ? (
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                        {filteredServices.map((service) => (
                            <motion.div
                                layoutId={`card-${service.id}`}
                                key={service.id}
                                whileHover={{ y: -10, boxShadow: `0 20px 40px ${service.accent}33` }}
                                className="service-card"
                                style={{
                                    position: 'relative',
                                    height: '350px',
                                    borderRadius: '20px',
                                    overflow: 'hidden',
                                    display: 'flex',
                                    flexDirection: 'column',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    textAlign: 'center',
                                    cursor: 'pointer',
                                    color: 'white',
                                    background: service.bgImg
                                        ? `linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.65)), url(${service.bgImg}) center/cover no-repeat`
                                        : service.gradient,
                                    border: `1px solid ${service.accent}33`
                                }}
                                onClick={() => setSelectedService(service)}
                            >
                                {/* Decorative circles */}
                                <div style={{
                                    position: 'absolute',
                                    width: '250px',
                                    height: '250px',
                                    borderRadius: '50%',
                                    border: `1px solid ${service.accent}33`,
                                    top: '-80px',
                                    right: '-80px',
                                    pointerEvents: 'none'
                                }} />
                                <div style={{
                                    position: 'absolute',
                                    width: '150px',
                                    height: '150px',
                                    borderRadius: '50%',
                                    border: `1px solid ${service.accent}44`,
                                    bottom: '-40px',
                                    left: '-40px',
                                    pointerEvents: 'none'
                                }} />

                                {/* Content */}
                                <div style={{ position: 'relative', zIndex: 1, padding: '2rem' }}>
                                    <div style={{
                                        backgroundColor: `${service.accent}22`,
                                        width: '90px',
                                        height: '90px',
                                        borderRadius: '50%',
                                        display: 'flex',
                                        alignItems: 'center',
                                        justifyContent: 'center',
                                        margin: '0 auto 1.5rem',
                                        border: `2px solid ${service.accent}66`,
                                        color: service.accent,
                                        boxShadow: `0 0 20px ${service.accent}44`
                                    }}>
                                        {service.icon}
                                    </div>
                                    <h3 style={{ fontSize: '1.4rem', marginBottom: '0.8rem', fontWeight: 800, color: 'white' }}>{service.title}</h3>
                                    <p style={{ fontSize: '0.95rem', opacity: 0.8, marginBottom: '1.5rem', color: '#ddd' }}>{service.shortDesc}</p>
                                    <motion.button
                                        className="view-more"
                                        whileHover={{
                                            backgroundColor: service.accent,
                                            color: '#fff',
                                            scale: 1.05,
                                            boxShadow: `0 10px 20px ${service.accent}44`
                                        }}
                                        style={{
                                            backgroundColor: `${service.accent}22`,
                                            color: service.accent,
                                            padding: '0.7rem 1.8rem',
                                            borderRadius: '30px',
                                            fontSize: '0.9rem',
                                            fontWeight: 700,
                                            border: `1px solid ${service.accent}66`,
                                            transition: 'all 0.3s ease',
                                            cursor: 'pointer'
                                        }}
                                    >
                                        View More
                                    </motion.button>
                                </div>

                                {/* Bottom accent line */}
                                <div style={{
                                    position: 'absolute',
                                    bottom: 0,
                                    left: 0,
                                    right: 0,
                                    height: '3px',
                                    background: `linear-gradient(90deg, transparent, ${service.accent}, transparent)`
                                }} />
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <div style={{ textAlign: 'center', padding: '4rem 0' }}>
                        <SearchX size={80} style={{ color: '#ccc', marginBottom: '1.5rem' }} />
                        <h3>No matching services found</h3>
                        <p style={{ color: '#888', marginBottom: '2rem' }}>Try searching with different keywords or browse all services.</p>
                        <button className="btn-primary" onClick={clearSearch}>Show All Services</button>
                    </div>
                )}
            </div>

            {/* Detail Modal */}
            <AnimatePresence>
                {selectedService && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        style={{
                            position: 'fixed',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: '100%',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            zIndex: 3000,
                            padding: '1rem'
                        }}
                    >
                        {/* Overlay */}
                        <div
                            onClick={() => setSelectedService(null)}
                            style={{
                                position: 'absolute',
                                top: 0,
                                left: 0,
                                width: '100%',
                                height: '100%',
                                backgroundColor: 'rgba(0,0,0,0.8)',
                            }}
                        />

                        {/* Modal Content */}
                        <motion.div
                            layoutId={`card-${selectedService.id}`}
                            style={{
                                position: 'relative',
                                width: '100%',
                                maxWidth: '600px',
                                backgroundColor: theme === 'light' ? 'white' : '#1e1e1e',
                                color: theme === 'light' ? 'inherit' : '#f0f0f0',
                                borderRadius: '24px',
                                padding: '3rem',
                                zIndex: 3100,
                                textAlign: 'center',
                                boxShadow: '0 20px 50px rgba(0,0,0,0.3)'
                            }}
                        >
                            <button
                                onClick={() => setSelectedService(null)}
                                style={{
                                    position: 'absolute',
                                    top: '1.5rem',
                                    right: '1.5rem',
                                    background: 'none',
                                    color: theme === 'light' ? '#999' : '#666',
                                    cursor: 'pointer'
                                }}
                            >
                                <X size={32} />
                            </button>
                            <div style={{ color: selectedService.color, marginBottom: '2rem' }}>{selectedService.icon}</div>
                            <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>{selectedService.title}</h2>
                            <p style={{ fontSize: '1.2rem', lineHeight: '1.8', color: theme === 'light' ? '#555' : '#ccc', marginBottom: '2rem' }}>
                                {selectedService.longDesc}
                            </p>
                            <button
                                onClick={() => setSelectedService(null)}
                                className="btn-primary"
                                style={{ padding: '0.8rem 2.5rem', borderRadius: '30px' }}
                            >
                                Close Details
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

export default Services;
