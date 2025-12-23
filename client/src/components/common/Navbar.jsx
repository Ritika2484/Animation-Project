import { useState, useRef, useEffect } from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@hooks/useAuth';
import Button from '@components/common/Button';
import './Navbar.css';

const Navbar = () => {
    const { user, isAuthenticated, logout } = useAuth();
    const navigate = useNavigate();
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const userMenuRef = useRef(null);

    const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
    const toggleUserMenu = () => setIsUserMenuOpen(!isUserMenuOpen);

    // Close user menu when clicking outside
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (userMenuRef.current && !userMenuRef.current.contains(event.target)) {
                setIsUserMenuOpen(false);
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleLogout = async () => {
        await logout();
        setIsUserMenuOpen(false);
        navigate('/login');
    };

    const handleProfileClick = () => {
        setIsUserMenuOpen(false);
        navigate('/profile');
    };

    return (
        <nav className="navbar">
            <div className="container navbar-container">
                <NavLink to="/" className="navbar-logo">
                    MagicTales <span className="logo-icon">🦊</span>
                </NavLink>

                {/* Desktop Menu */}
                <div className="navbar-links desktop-only">
                    <NavLink to="/" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                        Home
                    </NavLink>

                    {isAuthenticated && (
                        <>
                            <NavLink to="/library" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                                Library 📚
                            </NavLink>
                            <NavLink to="/bookmarks" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                                Bookmarks ⭐
                            </NavLink>
                            {user?.role === 'admin' && (
                                <NavLink to="/admin" className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}>
                                    Admin ⚙️
                                </NavLink>
                            )}
                        </>
                    )}
                </div>

                <div className="navbar-actions desktop-only">
                    {isAuthenticated ? (
                        <div className="user-menu-container" ref={userMenuRef}>
                            <button
                                className="user-menu-button"
                                onClick={toggleUserMenu}
                            >
                                <span className="user-avatar">
                                    {user?.firstName?.[0]?.toUpperCase() || user?.username?.[0]?.toUpperCase() || '👤'}
                                </span>
                                <span className="user-name">
                                    Hi, {user?.firstName || user?.username}!
                                </span>
                                <span className={`dropdown-arrow ${isUserMenuOpen ? 'open' : ''}`}>▼</span>
                            </button>

                            <AnimatePresence>
                                {isUserMenuOpen && (
                                    <motion.div
                                        className="user-dropdown"
                                        initial={{ opacity: 0, y: -10 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -10 }}
                                        transition={{ duration: 0.2 }}
                                    >
                                        <div className="dropdown-header">
                                            <div className="dropdown-user-info">
                                                <strong>{user?.firstName && user?.lastName
                                                    ? `${user.firstName} ${user.lastName}`
                                                    : user?.username}</strong>
                                                <span className="dropdown-email">{user?.email}</span>
                                            </div>
                                        </div>
                                        <div className="dropdown-divider"></div>
                                        <button
                                            className="dropdown-item"
                                            onClick={handleProfileClick}
                                        >
                                            <span className="dropdown-icon">👤</span>
                                            Edit Profile
                                        </button>
                                        <div className="dropdown-divider"></div>
                                        <button
                                            className="dropdown-item logout"
                                            onClick={handleLogout}
                                        >
                                            <span className="dropdown-icon">🚪</span>
                                            Logout
                                        </button>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </div>
                    ) : (
                        <div className="auth-buttons">
                            <Button size="sm" variant="ghost" onClick={() => navigate('/login')}>
                                Login
                            </Button>
                            <Button size="sm" onClick={() => navigate('/register')}>
                                Sign Up
                            </Button>
                        </div>
                    )}
                </div>

                {/* Mobile Menu Button */}
                <button className="mobile-menu-btn" onClick={toggleMenu}>
                    <span className="hamburger-icon">{isMenuOpen ? '✕' : '☰'}</span>
                </button>

                {/* Mobile Menu */}
                <AnimatePresence>
                    {isMenuOpen && (
                        <motion.div
                            className="mobile-menu"
                            initial={{ opacity: 0, y: -20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                        >
                            <NavLink to="/" onClick={toggleMenu} className="mobile-nav-link">
                                Home
                            </NavLink>

                            {isAuthenticated && (
                                <>
                                    <NavLink to="/library" onClick={toggleMenu} className="mobile-nav-link">
                                        Library 📚
                                    </NavLink>
                                    <NavLink to="/profile" onClick={toggleMenu} className="mobile-nav-link">
                                        Profile 👤
                                    </NavLink>
                                    <NavLink to="/bookmarks" onClick={toggleMenu} className="mobile-nav-link">
                                        Bookmarks ⭐
                                    </NavLink>
                                    <NavLink to="/create-child" onClick={toggleMenu} className="mobile-nav-link">
                                        Add Child Profile 👶
                                    </NavLink>
                                    {user?.role === 'admin' && (
                                        <NavLink to="/admin" onClick={toggleMenu} className="mobile-nav-link">
                                            Admin Dashboard ⚙️
                                        </NavLink>
                                    )}
                                    <div className="mobile-nav-divider"></div>
                                    <button onClick={handleLogout} className="mobile-nav-link logout-btn">
                                        Logout
                                    </button>
                                </>
                            )}

                            {!isAuthenticated && (
                                <div className="mobile-auth-buttons">
                                    <Button onClick={() => { navigate('/login'); toggleMenu(); }}>
                                        Login
                                    </Button>
                                    <Button variant="outline" onClick={() => { navigate('/register'); toggleMenu(); }}>
                                        Sign Up
                                    </Button>
                                </div>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </nav>
    );
};

export default Navbar;
