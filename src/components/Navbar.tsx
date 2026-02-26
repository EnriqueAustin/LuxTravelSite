'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/lib/cn';

const navLinks = [
    { label: 'Destinations', href: '#destinations' },
    { label: 'Experiences', href: '#experiences' },
    { label: 'Membership', href: '#membership' },
    { label: 'Testimonials', href: '#testimonials' },
    { label: 'Contact', href: '#concierge' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [activeSection, setActiveSection] = useState('');
    const [mobileOpen, setMobileOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);

            const sections = navLinks.map((l) => l.href.replace('#', ''));
            let current = '';
            for (const id of sections) {
                const el = document.getElementById(id);
                if (el) {
                    const rect = el.getBoundingClientRect();
                    if (rect.top <= 120) current = id;
                }
            }
            setActiveSection(current);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    useEffect(() => {
        if (mobileOpen) {
            document.body.style.overflow = 'hidden';
        } else {
            document.body.style.overflow = '';
        }
        return () => { document.body.style.overflow = ''; };
    }, [mobileOpen]);

    return (
        <header
            className={cn(
                'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
                scrolled ? 'glass shadow-lg shadow-black/20' : 'bg-transparent'
            )}
        >
            <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between" aria-label="Main navigation">
                {/* Logo */}
                <a href="#" className="flex items-center gap-2 group" aria-label="Aurora Luxe Travel home">
                    <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-cyan via-accent-purple to-accent-magenta flex items-center justify-center text-midnight font-heading font-bold text-sm group-hover:shadow-lg group-hover:shadow-accent-purple/30 transition-shadow">
                        A
                    </div>
                    <span className="font-heading font-semibold text-lg tracking-wide hidden sm:block">
                        <span className="text-ivory">AURORA</span>
                        <span className="text-accent-cyan ml-1">LUXE</span>
                    </span>
                </a>

                {/* Desktop Links */}
                <ul className="hidden lg:flex items-center gap-1">
                    {navLinks.map((link) => {
                        const sectionId = link.href.replace('#', '');
                        const isActive = activeSection === sectionId;
                        return (
                            <li key={link.href}>
                                <a
                                    href={link.href}
                                    className={cn(
                                        'relative px-4 py-2 text-sm font-medium rounded-lg transition-all duration-300',
                                        isActive
                                            ? 'text-accent-cyan'
                                            : 'text-ivory-muted hover:text-ivory'
                                    )}
                                >
                                    {link.label}
                                    {isActive && (
                                        <motion.span
                                            layoutId="nav-active"
                                            className="absolute bottom-0 left-2 right-2 h-0.5 bg-gradient-to-r from-accent-cyan to-accent-purple rounded-full"
                                            transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                                        />
                                    )}
                                </a>
                            </li>
                        );
                    })}
                </ul>

                {/* Desktop CTA */}
                <a
                    href="#concierge"
                    className="hidden lg:inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold bg-gradient-to-r from-accent-cyan via-accent-purple to-accent-magenta text-midnight hover:shadow-lg hover:shadow-accent-purple/30 hover:-translate-y-0.5 transition-all duration-300"
                >
                    Request Itinerary
                </a>

                {/* Mobile hamburger */}
                <button
                    onClick={() => setMobileOpen(!mobileOpen)}
                    className="lg:hidden p-2 rounded-lg hover:bg-surface transition-colors"
                    aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={mobileOpen}
                >
                    <div className="w-5 h-4 flex flex-col justify-between">
                        <span className={cn('block h-0.5 bg-ivory rounded-full transition-all duration-300 origin-center', mobileOpen && 'rotate-45 translate-y-[7px]')} />
                        <span className={cn('block h-0.5 bg-ivory rounded-full transition-all duration-300', mobileOpen && 'opacity-0 scale-0')} />
                        <span className={cn('block h-0.5 bg-ivory rounded-full transition-all duration-300 origin-center', mobileOpen && '-rotate-45 -translate-y-[7px]')} />
                    </div>
                </button>
            </nav>

            {/* Mobile menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className="lg:hidden glass border-t border-white/5 overflow-hidden"
                    >
                        <ul className="px-4 py-4 space-y-1">
                            {navLinks.map((link) => (
                                <li key={link.href}>
                                    <a
                                        href={link.href}
                                        onClick={() => setMobileOpen(false)}
                                        className="block px-4 py-3 text-ivory-muted hover:text-accent-cyan hover:bg-surface/50 rounded-xl transition-all text-sm font-medium"
                                    >
                                        {link.label}
                                    </a>
                                </li>
                            ))}
                            <li className="pt-2">
                                <a
                                    href="#concierge"
                                    onClick={() => setMobileOpen(false)}
                                    className="block text-center px-4 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-accent-cyan via-accent-purple to-accent-magenta text-midnight"
                                >
                                    Request Itinerary
                                </a>
                            </li>
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </header>
    );
}
