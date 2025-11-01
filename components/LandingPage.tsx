import React from 'react';
import { PARKS } from '../constants';
import type { ParkId } from '../types';
import { useTranslations } from '../useTranslations';

interface LandingPageProps {
    onSelectPark: (parkId: ParkId) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ onSelectPark }) => {
    const t = useTranslations();

    return (
        <div className="text-center text-white animate-fade-in-up">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-shadow">{t.landingTitle}</h1>
            <p className="mt-4 mb-12 text-lg md:text-xl text-shadow">{t.landingSubtitle}</p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 max-w-5xl mx-auto">
                {Object.values(PARKS).map(park => {
                    const parkName = t[`${park.id}Name` as keyof typeof t] as string;
                    return (
                        <div 
                            key={park.id} 
                            onClick={() => onSelectPark(park.id)} 
                            className="relative h-96 rounded-2xl overflow-hidden shadow-2xl cursor-pointer group transform hover:scale-105 transition-transform duration-300"
                            aria-label={`Select ${parkName}`}
                            role="button"
                            tabIndex={0}
                            onKeyDown={(e) => e.key === 'Enter' && onSelectPark(park.id)}
                        >
                            <img src={park.imageUrl} alt={parkName} className="w-full h-full object-cover" />
                            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent transition-opacity duration-300 group-hover:from-black/80"></div>
                            <h2 className="absolute bottom-6 left-6 text-3xl font-bold text-white transition-transform duration-300 group-hover:translate-y-[-4px]">{parkName}</h2>
                        </div>
                    );
                })}
            </div>
            {/* Fix: Removed the `jsx` prop from the style tag as it is not a standard React attribute and is specific to Next.js's styled-jsx. */}
            <style>{`
                .text-shadow {
                    text-shadow: 2px 2px 8px rgba(0,0,0,0.6);
                }
                @keyframes fade-in-up {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-fade-in-up {
                    animation: fade-in-up 0.8s ease-out forwards;
                }
            `}</style>
        </div>
    );
};