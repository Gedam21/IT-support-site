import React, { useState } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { Menu, X, Sun, Moon, Search, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = ({ theme, toggleTheme }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [showSearch, setShowSearch] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();

    const handleSearch = (e) => {
        e.preventDefault();
        if (searchQuery.trim()) {
            navigate(`/services?q=${encodeURIComponent(searchQuery.trim())}`);
            setShowSearch(false);
            setSearchQuery('');
            setIsOpen(false);
        }
    };

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About', path: '/about' },
        { name: 'Services', path: '/services' },
        { name: 'Projects', path: '/projects' },
        { name: 'Contact', path: '/contact' },
    ];

    const activeStyle = {
        color: 'var(--secondary)',
        borderBottom: '2px solid var(--secondary)',
        paddingBottom: '2px'
    };

    const idleStyle = {
        color: 'inherit',
        borderBottom: '2px solid transparent',
        paddingBottom: '2px'
    };

    return (
        <nav className="navbar" style={{
            position: 'sticky',
            top: 0,
            zIndex: 1000,
            backgroundColor: theme === 'light' ? 'rgba(255, 255, 255, 0.9)' : 'rgba(26, 26, 26, 0.9)',
            backdropFilter: 'blur(10px)',
            boxShadow: theme === 'light' ? '0 2px 10px rgba(0,0,0,0.1)' : '0 2px 10px rgba(0,0,0,0.5)',
            padding: '1rem 0',
            transition: 'background-color 0.3s ease, color 0.3s ease'
        }}>
            <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontWeight: 800, fontSize: '1.5rem', color: 'var(--primary)', textDecoration: 'none' }}>
                    <img src="/newscope.png" alt="NewScope Logo" style={{ height: '40px', width: 'auto' }} />
                    <span>NewScope</span>
                </Link>

                {/* Desktop Nav */}
                <div className="desktop-nav" style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                    {navLinks.map((link) => (
                        <NavLink
                            key={link.name}
                            to={link.path}
                            style={({ isActive }) => ({
                                fontWeight: 600,
                                ...(isActive ? activeStyle : idleStyle)
                            })}
                        >
                            {link.name}
                        </NavLink>
                    ))}

                    {/* Search & Theme Toggles */}
                    <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                        <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                            <AnimatePresence>
                                {showSearch && (
                                    <motion.form
                                        onSubmit={handleSearch}
                                        initial={{ width: 0, opacity: 0 }}
                                        animate={{ width: '200px', opacity: 1 }}
                                        exit={{ width: 0, opacity: 0 }}
                                        style={{ overflow: 'hidden', marginRight: '0.5rem' }}
                                    >
                                        <input
                                            type="text"
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            placeholder="Search services..."
                                            autoFocus
                                            style={{
                                                padding: '0.5rem 1rem',
                                                borderRadius: '20px',
                                                border: '1px solid var(--secondary)',
                                                background: theme === 'light' ? '#fff' : '#222',
                                                color: 'inherit',
                                                width: '100%',
                                                outline: 'none'
                                            }}
                                        />
                                    </motion.form>
                                )}
                            </AnimatePresence>
                            <button
                                onClick={() => setShowSearch(!showSearch)}
                                style={{
                                    background: 'none',
                                    color: 'var(--text)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    cursor: 'pointer',
                                    padding: '0.5rem',
                                    borderRadius: '50%',
                                    backgroundColor: 'rgba(128,128,128,0.1)',
                                    transition: 'all 0.3s ease'
                                }}
                                onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--secondary)'}
                                onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(128,128,128,0.1)'}
                            >
                                {showSearch ? <X size={20} /> : <Search size={20} />}
                            </button>
                        </div>

                        <button
                            onClick={toggleTheme}
                            style={{
                                background: 'none',
                                color: 'var(--text)',
                                display: 'flex',
                                alignItems: 'center',
                                cursor: 'pointer',
                                padding: '0.5rem',
                                borderRadius: '50%',
                                backgroundColor: 'rgba(128,128,128,0.1)',
                                transition: 'all 0.3s ease'
                            }}
                            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--secondary)'}
                            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(128,128,128,0.1)'}
                        >
                            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                        </button>
                    </div>
                </div>

                {/* Mobile Icons */}
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                    <button
                        onClick={() => setShowSearch(!showSearch)}
                        style={{
                            display: 'none',
                            background: 'none',
                            color: 'var(--text)',
                            cursor: 'pointer',
                            padding: '0.4rem',
                            borderRadius: '50%',
                            backgroundColor: 'rgba(128,128,128,0.1)',
                            transition: 'all 0.3s ease'
                        }}
                        className="mobile-search-toggle"
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--secondary)'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(128,128,128,0.1)'}
                    >
                        <Search size={20} />
                    </button>
                    <button
                        onClick={toggleTheme}
                        className="mobile-theme-toggle"
                        style={{
                            display: 'none',
                            background: 'none',
                            color: 'var(--text)',
                            cursor: 'pointer',
                            padding: '0.4rem',
                            borderRadius: '50%',
                            backgroundColor: 'rgba(128,128,128,0.1)',
                            transition: 'all 0.3s ease'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'var(--secondary)'}
                        onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(128,128,128,0.1)'}
                    >
                        {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
                    </button>
                    <div className="mobile-toggle" onClick={() => setIsOpen(!isOpen)} style={{ display: 'none', cursor: 'pointer', color: 'var(--text)' }}>
                        {isOpen ? <X size={28} /> : <Menu size={28} />}
                    </div>
                </div>
            </div>

            {/* Mobile Nav */}
            <AnimatePresence>
                {(isOpen || showSearch) && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mobile-nav-drawer"
                        style={{ overflow: 'hidden', backgroundColor: theme === 'light' ? 'white' : '#1a1a1a' }}
                    >
                        {showSearch && (
                            <form onSubmit={handleSearch} style={{ padding: '1rem 2rem' }}>
                                <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
                                    <input
                                        type="text"
                                        value={searchQuery}
                                        onChange={(e) => setSearchQuery(e.target.value)}
                                        placeholder="Search services..."
                                        style={{
                                            width: '100%',
                                            padding: '0.8rem 1.2rem',
                                            borderRadius: '30px',
                                            border: '1px solid var(--secondary)',
                                            background: theme === 'light' ? '#f0f0f0' : '#222',
                                            color: 'inherit',
                                            outline: 'none'
                                        }}
                                    />
                                    <button type="submit" style={{ position: 'absolute', right: '1rem', background: 'none', color: 'var(--secondary)', cursor: 'pointer' }}>
                                        <ArrowRight size={20} />
                                    </button>
                                </div>
                            </form>
                        )}
                        {isOpen && (
                            <div style={{ display: 'flex', flexDirection: 'column', padding: '1rem 2rem', gap: '1rem' }}>
                                {navLinks.map((link) => (
                                    <NavLink
                                        key={link.name}
                                        to={link.path}
                                        onClick={() => setIsOpen(false)}
                                        style={({ isActive }) => ({
                                            fontWeight: 600,
                                            color: isActive ? 'var(--secondary)' : 'inherit'
                                        })}
                                    >
                                        {link.name}
                                    </NavLink>
                                ))}
                            </div>
                        )}
                    </motion.div>
                )}
            </AnimatePresence>

            <style>{`
        .mobile-nav-drawer { display: none; }
        @media (max-width: 768px) {
          .desktop-nav { display: none !important; }
          .mobile-toggle, .mobile-theme-toggle, .mobile-search-toggle { display: block !important; }
          .mobile-nav-drawer { display: block; }
        }
      `}</style>
        </nav>
    );
};

export default Navbar;
