'use client';

import Image from 'next/image';
import { experiences } from '@/data/experiences';
import SectionReveal from '@/components/ui/SectionReveal';

export default function ExperienceList() {
    return (
        <section id="experiences" className="relative py-24 sm:py-32 overflow-hidden" aria-label="Signature Experiences">
            {/* Background accent */}
            <div className="absolute top-1/2 left-0 w-[500px] h-[500px] rounded-full bg-accent-purple/5 blur-[120px] pointer-events-none" />
            <div className="absolute bottom-0 right-0 w-[400px] h-[400px] rounded-full bg-accent-cyan/5 blur-[100px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <SectionReveal>
                    <div className="text-center mb-16">
                        <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase mb-4 border border-white/10 bg-white/5 text-accent-purple">
                            Signature Experiences
                        </span>
                        <h2 className="font-heading text-4xl sm:text-5xl font-bold text-ivory mb-4">
                            Extraordinary by{' '}
                            <span className="bg-gradient-to-r from-accent-purple to-accent-magenta bg-clip-text text-transparent">
                                Design
                            </span>
                        </h2>
                        <p className="text-ivory-muted max-w-xl mx-auto">
                            Immersive experiences that transcend the ordinary. Each one meticulously crafted, impossibly exclusive.
                        </p>
                    </div>
                </SectionReveal>

                <div className="space-y-20">
                    {experiences.map((exp, i) => {
                        const isReversed = i % 2 === 1;
                        return (
                            <SectionReveal key={exp.id} delay={0.1}>
                                <div className={`flex flex-col ${isReversed ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-8 lg:gap-12 items-center`}>
                                    {/* Image */}
                                    <div className="w-full lg:w-1/2">
                                        <div className="relative h-72 sm:h-80 lg:h-96 rounded-2xl overflow-hidden group">
                                            <Image
                                                src={exp.imageUrl}
                                                alt={exp.title}
                                                fill
                                                className="object-cover transition-transform duration-700 group-hover:scale-105"
                                                sizes="(max-width: 1024px) 100vw, 50vw"
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-midnight/60 via-transparent to-transparent" />
                                            <div className="absolute bottom-4 left-4 text-4xl">{exp.icon}</div>
                                        </div>
                                    </div>

                                    {/* Content */}
                                    <div className="w-full lg:w-1/2">
                                        <p className="text-sm text-accent-purple font-medium tracking-wide uppercase mb-2">
                                            {exp.tagline}
                                        </p>
                                        <h3 className="font-heading text-2xl sm:text-3xl font-bold text-ivory mb-4">
                                            {exp.title}
                                        </h3>
                                        <p className="text-ivory-muted leading-relaxed mb-6">
                                            {exp.description}
                                        </p>
                                        <div className="grid grid-cols-2 gap-3">
                                            {exp.highlights.map((h) => (
                                                <div key={h} className="flex items-center gap-2 text-sm text-ivory-muted">
                                                    <span className="w-1.5 h-1.5 rounded-full bg-gradient-to-r from-accent-cyan to-accent-purple flex-shrink-0" />
                                                    {h}
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </SectionReveal>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
