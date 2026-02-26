'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function FloatingCTA() {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            // Show after scrolling past hero, hide when concierge form is in view
            const scrollY = window.scrollY;
            const conciergeEl = document.getElementById('concierge');
            const heroHeight = window.innerHeight;

            if (conciergeEl) {
                const conciergeTop = conciergeEl.getBoundingClientRect().top;
                setVisible(scrollY > heroHeight * 0.5 && conciergeTop > window.innerHeight);
            } else {
                setVisible(scrollY > heroHeight * 0.5);
            }
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <AnimatePresence>
            {visible && (
                <motion.a
                    href="#concierge"
                    initial={{ opacity: 0, y: 20, scale: 0.9 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                    className="fixed bottom-6 right-6 z-50 lg:hidden px-5 py-3 rounded-2xl text-sm font-semibold bg-gradient-to-r from-accent-cyan via-accent-purple to-accent-magenta text-midnight shadow-2xl shadow-accent-purple/30 hover:-translate-y-0.5 transition-transform"
                    aria-label="Request Itinerary"
                >
                    ✦ Request Itinerary
                </motion.a>
            )}
        </AnimatePresence>
    );
}
