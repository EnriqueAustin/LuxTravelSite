'use client';

import { useState } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { destinations } from '@/data/destinations';
import { Destination } from '@/types';
import SectionReveal from '@/components/ui/SectionReveal';

function DestinationCard({ destination, index, onClick }: { destination: Destination; index: number; onClick: () => void }) {
    return (
        <SectionReveal delay={index * 0.1}>
            <button
                onClick={onClick}
                className="group relative w-full text-left rounded-2xl overflow-hidden bg-surface border border-white/5 hover:border-accent-cyan/30 transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl hover:shadow-accent-cyan/10 focus-visible:ring-2 focus-visible:ring-accent-cyan"
                aria-label={`View details for ${destination.name}`}
            >
                {/* Image */}
                <div className="relative h-56 sm:h-64 overflow-hidden">
                    <Image
                        src={destination.imageUrl}
                        alt={`${destination.name}, ${destination.region}`}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent" />
                    <div className="shimmer-overlay" />

                    {/* Price badge */}
                    <div className="absolute top-3 right-3 px-3 py-1 rounded-full glass text-xs font-semibold text-accent-cyan">
                        from {destination.currency}{destination.priceFrom.toLocaleString()}
                    </div>
                </div>

                {/* Content */}
                <div className="p-5">
                    <p className="text-xs font-medium text-accent-purple tracking-widest uppercase mb-1">
                        {destination.region}
                    </p>
                    <h3 className="font-heading text-xl font-semibold text-ivory mb-2 group-hover:text-accent-cyan transition-colors">
                        {destination.name}
                    </h3>
                    <p className="text-sm text-ivory-muted leading-relaxed line-clamp-2">
                        {destination.vibe}
                    </p>

                    {/* Quick facts - shown on hover */}
                    <div className="mt-3 flex flex-wrap gap-1.5 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        {destination.quickFacts.slice(0, 3).map((fact) => (
                            <span
                                key={fact}
                                className="text-[11px] px-2 py-0.5 rounded-full bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/20"
                            >
                                {fact}
                            </span>
                        ))}
                    </div>
                </div>
            </button>
        </SectionReveal>
    );
}

function DestinationModal({ destination, onClose }: { destination: Destination; onClose: () => void }) {
    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4"
            role="dialog"
            aria-modal="true"
            aria-label={`${destination.name} details`}
        >
            {/* Backdrop */}
            <div className="absolute inset-0 bg-midnight/80 backdrop-blur-sm" onClick={onClose} />

            {/* Modal */}
            <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ duration: 0.3 }}
                className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto glass-card rounded-3xl"
            >
                {/* Close button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full glass flex items-center justify-center text-ivory-muted hover:text-ivory transition-colors"
                    aria-label="Close dialog"
                >
                    ✕
                </button>

                {/* Image */}
                <div className="relative h-64 sm:h-72">
                    <Image
                        src={destination.imageUrl}
                        alt={`${destination.name}, ${destination.region}`}
                        fill
                        className="object-cover rounded-t-3xl"
                        sizes="(max-width: 672px) 100vw, 672px"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-obsidian via-transparent to-transparent" />
                </div>

                {/* Content */}
                <div className="p-6 sm:p-8 -mt-8 relative z-10">
                    <p className="text-xs font-medium text-accent-purple tracking-widest uppercase mb-1">
                        {destination.region}
                    </p>
                    <h2 className="font-heading text-3xl sm:text-4xl font-bold text-ivory mb-2">
                        {destination.name}
                    </h2>
                    <p className="text-accent-cyan font-semibold text-lg mb-4">
                        from {destination.currency}{destination.priceFrom.toLocaleString()} per person
                    </p>
                    <p className="text-ivory-muted leading-relaxed mb-6">
                        {destination.description}
                    </p>

                    {/* Quick facts */}
                    <div className="flex flex-wrap gap-2 mb-6">
                        {destination.quickFacts.map((fact) => (
                            <span
                                key={fact}
                                className="text-xs px-3 py-1.5 rounded-full bg-accent-cyan/10 text-accent-cyan border border-accent-cyan/20"
                            >
                                {fact}
                            </span>
                        ))}
                    </div>

                    <a
                        href="#concierge"
                        onClick={onClose}
                        className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold bg-gradient-to-r from-accent-cyan via-accent-purple to-accent-magenta text-midnight hover:shadow-lg hover:shadow-accent-purple/30 transition-all duration-300"
                    >
                        Request This Trip
                    </a>
                </div>
            </motion.div>
        </motion.div>
    );
}

export default function DestinationGrid() {
    const [selected, setSelected] = useState<Destination | null>(null);

    return (
        <section id="destinations" className="relative py-24 sm:py-32" aria-label="Destinations">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionReveal>
                    <div className="text-center mb-16">
                        <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase mb-4 border border-white/10 bg-white/5 text-accent-cyan">
                            Curated Destinations
                        </span>
                        <h2 className="font-heading text-4xl sm:text-5xl font-bold text-ivory mb-4">
                            Where Will You{' '}
                            <span className="bg-gradient-to-r from-accent-cyan to-accent-purple bg-clip-text text-transparent">
                                Wander?
                            </span>
                        </h2>
                        <p className="text-ivory-muted max-w-xl mx-auto">
                            Hand-selected destinations where luxury meets authenticity. Each journey is tailored to your desires.
                        </p>
                    </div>
                </SectionReveal>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {destinations.map((dest, i) => (
                        <DestinationCard
                            key={dest.slug}
                            destination={dest}
                            index={i}
                            onClick={() => setSelected(dest)}
                        />
                    ))}
                </div>
            </div>

            <AnimatePresence>
                {selected && (
                    <DestinationModal
                        destination={selected}
                        onClose={() => setSelected(null)}
                    />
                )}
            </AnimatePresence>
        </section>
    );
}
