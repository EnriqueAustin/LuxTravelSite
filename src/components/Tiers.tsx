'use client';

import { tiers } from '@/data/tiers';
import { cn } from '@/lib/cn';
import SectionReveal from '@/components/ui/SectionReveal';

export default function Tiers() {
    return (
        <section id="membership" className="relative py-24 sm:py-32" aria-label="Membership Tiers">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionReveal>
                    <div className="text-center mb-16">
                        <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase mb-4 border border-white/10 bg-white/5 text-gold">
                            Membership
                        </span>
                        <h2 className="font-heading text-4xl sm:text-5xl font-bold text-ivory mb-4">
                            Elevate Your{' '}
                            <span className="bg-gradient-to-r from-gold to-gold-light bg-clip-text text-transparent">
                                Status
                            </span>
                        </h2>
                        <p className="text-ivory-muted max-w-xl mx-auto">
                            Three tiers of privilege. One commitment to excellence. Choose the membership that matches your ambition.
                        </p>
                    </div>
                </SectionReveal>

                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8">
                    {tiers.map((tier, i) => (
                        <SectionReveal key={tier.id} delay={i * 0.1}>
                            <div
                                className={cn(
                                    'relative rounded-2xl p-[1px] h-full',
                                    tier.featured && 'animated-border'
                                )}
                            >
                                <div
                                    className={cn(
                                        'relative rounded-2xl p-6 sm:p-8 h-full flex flex-col',
                                        tier.featured
                                            ? 'bg-obsidian'
                                            : 'glass-card'
                                    )}
                                >
                                    {/* Featured badge */}
                                    {tier.featured && (
                                        <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-semibold bg-gradient-to-r from-accent-cyan to-accent-purple text-midnight">
                                            Most Exclusive
                                        </div>
                                    )}

                                    {/* Tier name */}
                                    <div className="mb-6">
                                        <h3
                                            className={cn(
                                                'font-heading text-2xl font-bold mb-1',
                                                tier.featured ? 'bg-gradient-to-r from-accent-cyan via-accent-purple to-accent-magenta bg-clip-text text-transparent' : 'text-ivory'
                                            )}
                                        >
                                            {tier.name}
                                        </h3>
                                        <p className="text-sm text-ivory-muted">{tier.tagline}</p>
                                    </div>

                                    {/* Price */}
                                    <div className="mb-6">
                                        <span
                                            className={cn(
                                                'text-lg font-semibold',
                                                tier.featured ? 'text-accent-cyan' : 'text-ivory'
                                            )}
                                        >
                                            {tier.priceLabel}
                                        </span>
                                    </div>

                                    {/* Perks */}
                                    <ul className="space-y-3 flex-1 mb-8">
                                        {tier.perks.map((perk) => (
                                            <li key={perk} className="flex items-start gap-3 text-sm text-ivory-muted">
                                                <svg className={cn('w-4 h-4 mt-0.5 flex-shrink-0', tier.featured ? 'text-accent-cyan' : 'text-accent-purple')} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                                                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                                                </svg>
                                                {perk}
                                            </li>
                                        ))}
                                    </ul>

                                    {/* CTA */}
                                    <a
                                        href="#concierge"
                                        className={cn(
                                            'block text-center px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5',
                                            tier.featured
                                                ? 'bg-gradient-to-r from-accent-cyan via-accent-purple to-accent-magenta text-midnight hover:shadow-lg hover:shadow-accent-purple/30'
                                                : 'border border-white/15 text-ivory hover:border-accent-cyan/50 hover:text-accent-cyan'
                                        )}
                                    >
                                        {tier.featured ? 'Request Invitation' : 'Learn More'}
                                    </a>
                                </div>
                            </div>
                        </SectionReveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
