import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Mail, Phone, MapPin } from 'lucide-react';

const quickLinks = [
    { label: 'Home', to: '/' },
    { label: 'About Us', to: '/about' },
    { label: 'Services', to: '/services' },
    { label: 'Projects', to: '/projects' },
    { label: 'Contact', to: '/contact' },
];

const Footer = () => {
    const handleLinkClick = () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    return (
        <footer style={{ backgroundColor: '#1a1a1a', color: 'white', padding: '4rem 0 2rem 0' }}>
            <div className="container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '3rem' }}>
                    {/* Company Info */}
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                            <img src="/newscope.png" alt="NewScope Logo" style={{ height: '50px', width: 'auto' }} />
                            <h3 style={{ color: 'var(--secondary)', fontSize: '1.5rem', margin: 0 }}>NewScope IT Support</h3>
                        </div>
                        <p style={{ color: '#aaa', marginBottom: '1.5rem', lineHeight: '1.7' }}>
                            Your trusted partner for modern IT solutions and electrical installations. We bring innovation and reliability to your home and business.
                        </p>
                        <div style={{ display: 'flex', gap: '1rem' }}>
                            {[
                                { Icon: Facebook, url: '#' },
                                { Icon: Twitter, url: '#' },
                                { Icon: Instagram, url: '#' },
                                { Icon: Linkedin, url: 'https://www.linkedin.com/public-profile/settings?lipi=urn%3Ali%3Apage%3Ad_flagship3_profile_self_edit_contact-info%3BTamdXzqtQlWfQOUPGYSCdw%3D%3D' }
                            ].map(({ Icon, url }, i) => (
                                <a
                                    key={i}
                                    href={url}
                                    target={url !== '#' ? "_blank" : undefined}
                                    rel={url !== '#' ? "noopener noreferrer" : undefined}
                                    style={{
                                        width: '36px', height: '36px', borderRadius: '50%',
                                        backgroundColor: 'rgba(255,255,255,0.1)',
                                        display: 'flex', alignItems: 'center', justifyContent: 'center',
                                        color: 'white', textDecoration: 'none',
                                        cursor: 'pointer', transition: 'background 0.3s'
                                    }}
                                    onMouseEnter={e => e.currentTarget.style.backgroundColor = 'var(--primary)'}
                                    onMouseLeave={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'}
                                >
                                    <Icon size={18} />
                                </a>
                            ))}
                            <a
                                href="https://t.me/GedamITsupportbot"
                                target="_blank"
                                rel="noopener noreferrer"
                                style={{
                                    width: '36px', height: '36px', borderRadius: '50%',
                                    backgroundColor: 'rgba(255,255,255,0.1)',
                                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                                    color: 'white', textDecoration: 'none',
                                    cursor: 'pointer', transition: 'background 0.3s'
                                }}
                                onMouseEnter={e => e.currentTarget.style.backgroundColor = '#0088cc'}
                                onMouseLeave={e => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'}
                            >
                                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m22 2-7 20-4-9-9-4Z" /><path d="M22 2 11 13" /></svg>
                            </a>
                        </div>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h4 style={{ marginBottom: '1.5rem', fontSize: '1.1rem', color: 'white' }}>Quick Links</h4>
                        <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '0.8rem' }}>
                            {quickLinks.map((link) => (
                                <li key={link.to}>
                                    <Link
                                        to={link.to}
                                        onClick={handleLinkClick}
                                        style={{
                                            color: '#aaa',
                                            textDecoration: 'none',
                                            display: 'flex',
                                            alignItems: 'center',
                                            gap: '0.5rem',
                                            transition: 'color 0.3s, padding-left 0.3s',
                                            cursor: 'pointer'
                                        }}
                                        onMouseEnter={e => {
                                            e.currentTarget.style.color = 'var(--secondary)';
                                            e.currentTarget.style.paddingLeft = '8px';
                                        }}
                                        onMouseLeave={e => {
                                            e.currentTarget.style.color = '#aaa';
                                            e.currentTarget.style.paddingLeft = '0px';
                                        }}
                                    >
                                        <span style={{ color: 'var(--primary)', fontSize: '0.8rem' }}>▶</span>
                                        {link.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Contact Info */}
                    <div>
                        <h4 style={{ marginBottom: '1.5rem', fontSize: '1.1rem', color: 'white' }}>Contact Us</h4>
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', color: '#aaa' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                <Phone size={18} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                                <span>+251 934 955 099</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                <Mail size={18} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                                <span>gedu0194@gmail.com</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                <MapPin size={18} style={{ color: 'var(--primary)', flexShrink: 0 }} />
                                <span>Addis Ababa, Ethiopia</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div style={{ borderTop: '1px solid #333', marginTop: '3rem', paddingTop: '2rem', textAlign: 'center', color: '#666', fontSize: '0.9rem' }}>
                    &copy; {new Date().getFullYear()} NewScope IT Support. All Rights Reserved.
                </div>
            </div>
        </footer>
    );
};

export default Footer;
