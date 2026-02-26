'use client';

import { useState } from 'react';
import { testimonials } from '@/data/testimonials';
import { cn } from '@/lib/cn';
import SectionReveal from '@/components/ui/SectionReveal';

export default function Testimonials() {
    const [activeIndex, setActiveIndex] = useState(0);

    return (
        <section id="testimonials" className="relative py-24 sm:py-32 overflow-hidden" aria-label="Testimonials">
            {/* Background */}
            <div className="absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-accent-magenta/5 blur-[150px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <SectionReveal>
                    <div className="text-center mb-16">
                        <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase mb-4 border border-white/10 bg-white/5 text-accent-magenta">
                            Testimonials
                        </span>
                        <h2 className="font-heading text-4xl sm:text-5xl font-bold text-ivory mb-4">
                            Voices of{' '}
                            <span className="bg-gradient-to-r from-accent-magenta to-accent-purple bg-clip-text text-transparent">
                                Excellence
                            </span>
                        </h2>
                        <p className="text-ivory-muted max-w-xl mx-auto">
                            Our members share their journeys. Each story, a testament to the Aurora Luxe difference.
                        </p>
                    </div>
                </SectionReveal>

                {/* Desktop: card grid */}
                <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {testimonials.slice(0, 3).map((t, i) => (
                        <SectionReveal key={t.id} delay={i * 0.1}>
                            <div className="glass-card rounded-2xl p-6 sm:p-8 h-full flex flex-col">
                                {/* Stars */}
                                <div className="flex gap-1 mb-4">
                                    {Array.from({ length: t.rating }).map((_, j) => (
                                        <span key={j} className="text-gold text-sm">★</span>
                                    ))}
                                </div>

                                {/* Quote */}
                                <blockquote className="text-ivory-muted text-sm leading-relaxed flex-1 mb-6">
                                    &ldquo;{t.quote}&rdquo;
                                </blockquote>

                                {/* Author */}
                                <div className="flex items-center gap-3">
                                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-cyan to-accent-purple flex items-center justify-center text-midnight font-heading font-bold text-sm">
                                        {t.avatarInitial}
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-ivory">{t.name}</p>
                                        <p className="text-xs text-ivory-muted">{t.title}</p>
                                    </div>
                                </div>
                            </div>
                        </SectionReveal>
                    ))}
                </div>

                {/* Mobile: carousel */}
                <div className="md:hidden">
                    <SectionReveal>
                        <div className="glass-card rounded-2xl p-6 mb-6">
                            <div className="flex gap-1 mb-4">
                                {Array.from({ length: testimonials[activeIndex].rating }).map((_, j) => (
                                    <span key={j} className="text-gold text-sm">★</span>
                                ))}
                            </div>
                            <blockquote className="text-ivory-muted text-sm leading-relaxed mb-6">
                                &ldquo;{testimonials[activeIndex].quote}&rdquo;
                            </blockquote>
                            <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-accent-cyan to-accent-purple flex items-center justify-center text-midnight font-heading font-bold text-sm">
                                    {testimonials[activeIndex].avatarInitial}
                                </div>
                                <div>
                                    <p className="text-sm font-semibold text-ivory">{testimonials[activeIndex].name}</p>
                                    <p className="text-xs text-ivory-muted">{testimonials[activeIndex].title}</p>
                                </div>
                            </div>
                        </div>

                        {/* Dots */}
                        <div className="flex justify-center gap-2">
                            {testimonials.map((_, i) => (
                                <button
                                    key={i}
                                    onClick={() => setActiveIndex(i)}
                                    className={cn(
                                        'w-2 h-2 rounded-full transition-all duration-300',
                                        i === activeIndex
                                            ? 'w-6 bg-gradient-to-r from-accent-cyan to-accent-purple'
                                            : 'bg-white/20 hover:bg-white/40'
                                    )}
                                    aria-label={`View testimonial ${i + 1}`}
                                />
                            ))}
                        </div>
                    </SectionReveal>
                </div>
            </div>
        </section>
    );
}
