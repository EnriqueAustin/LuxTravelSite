import { Experience } from '@/types';

export const experiences: Experience[] = [
    {
        id: 'private-jet-hops',
        title: 'Private Jet Island Hopping',
        tagline: 'Seamless sky-to-shore luxury',
        description: 'Traverse continents and coastlines aboard a bespoke-configured Gulfstream. Touch down at private airstrips, skip the terminals, and step straight into paradise. Each leg is curated with in-flight dining by a rotating roster of guest chefs.',
        icon: '✈️',
        imageUrl: 'https://images.unsplash.com/photo-1540962351504-03099e0a754b?w=1200&h=800&fit=crop&q=80',
        highlights: ['Gulfstream G700 charter', 'Guest chef on board', 'VIP terminal access', 'Multi-destination routing'],
    },
    {
        id: 'yacht-week',
        title: 'Superyacht Week',
        tagline: 'The ocean is your five-star resort',
        description: 'Seven nights aboard a 60-metre superyacht, crewed by 18, anchored in hidden coves from St. Tropez to Santorini. Dive into cerulean waters, dine on deck at sunset, and wake to a new horizon every morning.',
        icon: '🛥️',
        imageUrl: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?w=1200&h=800&fit=crop&q=80',
        highlights: ['60m superyacht', '18-person crew', 'Hidden cove itinerary', 'Onboard spa & cinema'],
    },
    {
        id: 'michelin-trails',
        title: 'Michelin Star Trails',
        tagline: 'A gastronomic odyssey across three countries',
        description: 'Embark on a two-week culinary pilgrimage through the world\'s most celebrated kitchens. From three-star temples in Paris to omakase counters in Tokyo, each meal is a masterpiece paired with rare vintages.',
        icon: '🍽️',
        imageUrl: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1200&h=800&fit=crop&q=80',
        highlights: ['12 Michelin-starred meals', 'Private kitchen tours', 'Sommelier pairings', 'Chef meet-and-greets'],
    },
    {
        id: 'desert-stargazing',
        title: 'Sahara Stargazing Retreat',
        tagline: 'Silence, sand, and a billion stars',
        description: 'Retreat to a luxury desert camp in the Moroccan Sahara where the Milky Way stretches from horizon to horizon. Guided by an astronomer, explore the cosmos from your private observation deck between camel treks and candlelit Berber feasts.',
        icon: '🌌',
        imageUrl: 'https://images.unsplash.com/photo-1509023464722-18d996393ca8?w=1200&h=800&fit=crop&q=80',
        highlights: ['Private observatory', 'Astronomer guide', 'Luxury desert camp', 'Berber cultural immersion'],
    },
    {
        id: 'alpine-wellness',
        title: 'Alpine Wellness Immersion',
        tagline: 'Rejuvenation at altitude',
        description: 'A seven-day reset in an exclusive alpine retreat perched above the clouds. World-class spa therapists, cryotherapy chambers, forest bathing, and Michelin-level plant-based cuisine combine to restore body and mind.',
        icon: '🏔️',
        imageUrl: 'https://images.unsplash.com/photo-1502786129293-79981df4e689?w=1200&h=800&fit=crop&q=80',
        highlights: ['Cryotherapy & thermal pools', 'Forest bathing', 'Personal wellness coach', 'Altitude yoga'],
    },
];
