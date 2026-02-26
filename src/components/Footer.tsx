export default function Footer() {
    const currentYear = new Date().getFullYear();

    return (
        <footer className="relative border-t border-white/5 py-12 sm:py-16" aria-label="Footer">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
                    {/* Brand */}
                    <div className="sm:col-span-2 lg:col-span-1">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-cyan via-accent-purple to-accent-magenta flex items-center justify-center text-midnight font-heading font-bold text-sm">
                                A
                            </div>
                            <span className="font-heading font-semibold text-lg tracking-wide">
                                <span className="text-ivory">AURORA</span>
                                <span className="text-accent-cyan ml-1">LUXE</span>
                            </span>
                        </div>
                        <p className="text-ivory-muted text-sm leading-relaxed max-w-xs">
                            Crafting extraordinary journeys for the world&apos;s most discerning travellers since 2018.
                        </p>
                    </div>

                    {/* Navigation */}
                    <div>
                        <h4 className="font-heading font-semibold text-ivory text-sm uppercase tracking-wider mb-4">Explore</h4>
                        <ul className="space-y-2">
                            {['Destinations', 'Experiences', 'Membership', 'Contact'].map((item) => (
                                <li key={item}>
                                    <a
                                        href={`#${item.toLowerCase()}`}
                                        className="text-sm text-ivory-muted hover:text-accent-cyan transition-colors"
                                    >
                                        {item === 'Contact' ? 'Concierge' : item}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Legal */}
                    <div>
                        <h4 className="font-heading font-semibold text-ivory text-sm uppercase tracking-wider mb-4">Legal</h4>
                        <ul className="space-y-2">
                            {['Privacy Policy', 'Terms of Service', 'Cookie Policy'].map((item) => (
                                <li key={item}>
                                    <span className="text-sm text-ivory-muted cursor-default">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Connect */}
                    <div>
                        <h4 className="font-heading font-semibold text-ivory text-sm uppercase tracking-wider mb-4">Connect</h4>
                        <ul className="space-y-2">
                            {['Instagram', 'LinkedIn', 'Twitter / X'].map((item) => (
                                <li key={item}>
                                    <span className="text-sm text-ivory-muted cursor-default">{item}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>

                {/* Bottom bar */}
                <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory-muted">
                    <p>© {currentYear} Aurora Luxe Travel. All rights reserved. This is a fictional brand.</p>
                    <p className="text-center sm:text-right">
                        Images via{' '}
                        <a
                            href="https://unsplash.com"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-accent-cyan hover:underline"
                        >
                            Unsplash
                        </a>
                        {' '}— free to use under the Unsplash License.
                    </p>
                </div>
            </div>
        </footer>
    );
}
