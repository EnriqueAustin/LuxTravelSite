'use client';

import { useState, useCallback } from 'react';
import { cn } from '@/lib/cn';
import SectionReveal from '@/components/ui/SectionReveal';
import Toast from '@/components/ui/Toast';

const INTERESTS = [
    'Beach & Islands', 'Mountain Retreat', 'Cultural Immersion', 'Wildlife Safari',
    'Culinary Journey', 'Wellness & Spa', 'Adventure Sports', 'City Exploration',
    'Yacht & Sailing', 'Romantic Getaway',
];

const BUDGETS = [
    'Under €5,000', '€5,000 – €15,000', '€15,000 – €30,000',
    '€30,000 – €50,000', '€50,000+', 'No limit',
];

interface FormData {
    name: string;
    email: string;
    dates: string;
    travelers: string;
    interests: string[];
    budget: string;
    notes: string;
}

interface FormErrors {
    name?: string;
    email?: string;
    dates?: string;
    travelers?: string;
    budget?: string;
}

export default function ConciergeForm() {
    const [form, setForm] = useState<FormData>({
        name: '', email: '', dates: '', travelers: '', interests: [], budget: '', notes: '',
    });
    const [errors, setErrors] = useState<FormErrors>({});
    const [showToast, setShowToast] = useState(false);

    const validate = (): boolean => {
        const newErrors: FormErrors = {};
        if (!form.name.trim()) newErrors.name = 'Name is required';
        if (!form.email.trim()) newErrors.email = 'Email is required';
        else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) newErrors.email = 'Invalid email';
        if (!form.dates.trim()) newErrors.dates = 'Travel dates are required';
        if (!form.travelers.trim()) newErrors.travelers = 'Number of travelers is required';
        if (!form.budget) newErrors.budget = 'Budget is required';
        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validate()) {
            setShowToast(true);
            setForm({ name: '', email: '', dates: '', travelers: '', interests: [], budget: '', notes: '' });
            setErrors({});
        }
    };

    const toggleInterest = (interest: string) => {
        setForm((prev) => ({
            ...prev,
            interests: prev.interests.includes(interest)
                ? prev.interests.filter((i) => i !== interest)
                : [...prev.interests, interest],
        }));
    };

    const handleCloseToast = useCallback(() => setShowToast(false), []);

    return (
        <section id="concierge" className="relative py-24 sm:py-32" aria-label="Request your itinerary">
            <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
                <SectionReveal>
                    <div className="text-center mb-12">
                        <span className="inline-block px-4 py-1.5 rounded-full text-xs font-medium tracking-widest uppercase mb-4 border border-white/10 bg-white/5 text-accent-cyan">
                            Start Your Journey
                        </span>
                        <h2 className="font-heading text-4xl sm:text-5xl font-bold text-ivory mb-4">
                            Design Your{' '}
                            <span className="bg-gradient-to-r from-accent-cyan to-accent-purple bg-clip-text text-transparent">
                                Dream Trip
                            </span>
                        </h2>
                        <p className="text-ivory-muted max-w-lg mx-auto">
                            Tell us your vision and our concierge team will craft a bespoke itinerary within 48 hours.
                        </p>
                    </div>
                </SectionReveal>

                <SectionReveal delay={0.1}>
                    <form onSubmit={handleSubmit} className="glass-card rounded-3xl p-6 sm:p-8 lg:p-10 space-y-6" noValidate>
                        {/* Name & Email row */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-ivory mb-2">Full Name *</label>
                                <input
                                    id="name"
                                    type="text"
                                    value={form.name}
                                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                                    className={cn(
                                        'w-full px-4 py-3 rounded-xl bg-surface border text-ivory text-sm placeholder:text-ivory-muted/50 outline-none transition-all input-glow',
                                        errors.name ? 'border-red-500' : 'border-white/10 focus:border-accent-cyan/50'
                                    )}
                                    placeholder="Alexandra Sterling"
                                />
                                {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                            </div>
                            <div>
                                <label htmlFor="email" className="block text-sm font-medium text-ivory mb-2">Email *</label>
                                <input
                                    id="email"
                                    type="email"
                                    value={form.email}
                                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                                    className={cn(
                                        'w-full px-4 py-3 rounded-xl bg-surface border text-ivory text-sm placeholder:text-ivory-muted/50 outline-none transition-all input-glow',
                                        errors.email ? 'border-red-500' : 'border-white/10 focus:border-accent-cyan/50'
                                    )}
                                    placeholder="alexandra@example.com"
                                />
                                {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                            </div>
                        </div>

                        {/* Dates & Travelers */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                            <div>
                                <label htmlFor="dates" className="block text-sm font-medium text-ivory mb-2">Travel Dates *</label>
                                <input
                                    id="dates"
                                    type="text"
                                    value={form.dates}
                                    onChange={(e) => setForm({ ...form, dates: e.target.value })}
                                    className={cn(
                                        'w-full px-4 py-3 rounded-xl bg-surface border text-ivory text-sm placeholder:text-ivory-muted/50 outline-none transition-all input-glow',
                                        errors.dates ? 'border-red-500' : 'border-white/10 focus:border-accent-cyan/50'
                                    )}
                                    placeholder="e.g., June 15 – June 28, 2026"
                                />
                                {errors.dates && <p className="text-red-400 text-xs mt-1">{errors.dates}</p>}
                            </div>
                            <div>
                                <label htmlFor="travelers" className="block text-sm font-medium text-ivory mb-2">Number of Travelers *</label>
                                <input
                                    id="travelers"
                                    type="text"
                                    value={form.travelers}
                                    onChange={(e) => setForm({ ...form, travelers: e.target.value })}
                                    className={cn(
                                        'w-full px-4 py-3 rounded-xl bg-surface border text-ivory text-sm placeholder:text-ivory-muted/50 outline-none transition-all input-glow',
                                        errors.travelers ? 'border-red-500' : 'border-white/10 focus:border-accent-cyan/50'
                                    )}
                                    placeholder="e.g., 2 adults, 1 child"
                                />
                                {errors.travelers && <p className="text-red-400 text-xs mt-1">{errors.travelers}</p>}
                            </div>
                        </div>

                        {/* Interests */}
                        <div>
                            <label className="block text-sm font-medium text-ivory mb-3">Travel Interests</label>
                            <div className="flex flex-wrap gap-2">
                                {INTERESTS.map((interest) => (
                                    <button
                                        key={interest}
                                        type="button"
                                        onClick={() => toggleInterest(interest)}
                                        className={cn('chip', form.interests.includes(interest) && 'active')}
                                    >
                                        {interest}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Budget */}
                        <div>
                            <label htmlFor="budget" className="block text-sm font-medium text-ivory mb-2">Budget Range *</label>
                            <select
                                id="budget"
                                value={form.budget}
                                onChange={(e) => setForm({ ...form, budget: e.target.value })}
                                className={cn(
                                    'w-full px-4 py-3 rounded-xl bg-surface border text-ivory text-sm outline-none transition-all input-glow appearance-none',
                                    errors.budget ? 'border-red-500' : 'border-white/10 focus:border-accent-cyan/50',
                                    !form.budget && 'text-ivory-muted/50'
                                )}
                            >
                                <option value="" disabled>Select your budget</option>
                                {BUDGETS.map((b) => (
                                    <option key={b} value={b} className="bg-surface text-ivory">{b}</option>
                                ))}
                            </select>
                            {errors.budget && <p className="text-red-400 text-xs mt-1">{errors.budget}</p>}
                        </div>

                        {/* Notes */}
                        <div>
                            <label htmlFor="notes" className="block text-sm font-medium text-ivory mb-2">Additional Notes</label>
                            <textarea
                                id="notes"
                                value={form.notes}
                                onChange={(e) => setForm({ ...form, notes: e.target.value })}
                                rows={4}
                                className="w-full px-4 py-3 rounded-xl bg-surface border border-white/10 focus:border-accent-cyan/50 text-ivory text-sm placeholder:text-ivory-muted/50 outline-none transition-all input-glow resize-none"
                                placeholder="Special requests, accessibility needs, celebration details..."
                            />
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            className="w-full sm:w-auto px-8 py-4 rounded-2xl text-sm font-semibold bg-gradient-to-r from-accent-cyan via-accent-purple to-accent-magenta text-midnight hover:shadow-2xl hover:shadow-accent-purple/30 hover:-translate-y-0.5 transition-all duration-300"
                        >
                            Submit Request
                        </button>
                    </form>
                </SectionReveal>
            </div>

            <Toast
                message="Your request has been received! Our concierge team will be in touch within 48 hours."
                show={showToast}
                onClose={handleCloseToast}
            />
        </section>
    );
}
