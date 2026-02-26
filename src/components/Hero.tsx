'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

export default function Hero() {
    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-center justify-center overflow-hidden noise"
            aria-label="Hero"
        >
            {/* Background Image */}
            <div className="absolute inset-0 z-0">
                <Image
                    src="https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=2400&h=1400&fit=crop&q=80"
                    alt="Luxury travel destination with pristine beach and crystal clear water"
                    fill
                    priority
                    className="object-cover"
                    sizes="100vw"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-midnight/80 via-midnight/60 to-midnight" />
                <div className="absolute inset-0 bg-gradient-to-r from-midnight/50 via-transparent to-midnight/50" />
            </div>

            {/* Aurora Blob */}
            <div className="aurora-blob top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2" />
            <div className="aurora-blob top-2/3 left-1/3 -translate-x-1/2 opacity-50" style={{ animationDelay: '-7s', width: '40vw', height: '40vw' }} />

            {/* Content */}
            <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                    <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase mb-6 border border-white/10 bg-white/5 text-ivory-muted">
                        Ultra-Premium Concierge Travel
                    </span>
                </motion.div>

                <motion.h1
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.15, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold tracking-tight leading-[0.95] mb-6"
                >
                    <span className="text-ivory">Beyond</span>
                    <br />
                    <span className="bg-gradient-to-r from-accent-cyan via-accent-purple to-accent-magenta bg-clip-text text-transparent">
                        First Class.
                    </span>
                </motion.h1>

                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="text-ivory-muted text-lg sm:text-xl max-w-2xl mx-auto mb-10 leading-relaxed"
                >
                    We architect extraordinary journeys for those who expect nothing less than perfection.
                    Private jets, superyachts, hidden villas — every detail, flawlessly orchestrated.
                </motion.p>

                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.45, ease: [0.25, 0.46, 0.45, 0.94] }}
                    className="flex flex-col sm:flex-row items-center justify-center gap-4"
                >
                    <a
                        href="#concierge"
                        className="group relative px-8 py-4 rounded-2xl text-sm font-semibold bg-gradient-to-r from-accent-cyan via-accent-purple to-accent-magenta text-midnight hover:shadow-2xl hover:shadow-accent-purple/30 hover:-translate-y-1 transition-all duration-300 w-full sm:w-auto text-center"
                    >
                        Design My Trip
                        <span className="absolute inset-0 rounded-2xl bg-white/0 group-hover:bg-white/10 transition-colors duration-300" />
                    </a>
                    <a
                        href="#destinations"
                        className="px-8 py-4 rounded-2xl text-sm font-semibold border border-white/15 text-ivory hover:border-accent-cyan/50 hover:text-accent-cyan hover:-translate-y-1 transition-all duration-300 w-full sm:w-auto text-center"
                    >
                        Explore Destinations
                    </a>
                </motion.div>

                {/* Scroll indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2, duration: 1 }}
                    className="absolute bottom-8 left-1/2 -translate-x-1/2"
                >
                    <motion.div
                        animate={{ y: [0, 8, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                        className="w-6 h-10 rounded-full border-2 border-white/20 flex items-start justify-center pt-2"
                    >
                        <div className="w-1 h-2.5 rounded-full bg-accent-cyan/60" />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
