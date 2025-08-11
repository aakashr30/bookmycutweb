import { useState } from "react";
import { Scissors, Sparkles, Users, Info, Home, Menu, X } from 'lucide-react';


// Navbar Component
const Navbar = ({ activeSection, setActiveSection }) => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    const navItems = [
        { id: 'home', label: 'Home', icon: Home },
        { id: 'services', label: 'Services', icon: Scissors },
        { id: 'partners', label: 'Partners', icon: Users },
        { id: 'about', label: 'About Us', icon: Info }
    ];

    return (
        <nav className="navbar">
            <div className="nav-container">
                <div className="logo">BookMyCut</div>
                <ul className="nav-links">
                    {navItems.map(item => (
                        <li key={item.id}>
                            <a
                                href={`#${item.id}`}
                                className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
                                onClick={() => setActiveSection(item.id)}
                            >
                                {item.label}
                            </a>
                        </li>
                    ))}
                </ul>
                <button className="mobile-toggle" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                    {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </div>
        </nav>
    );
};

export default Navbar;