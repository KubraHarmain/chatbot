import React from 'react';
import { useLanguage } from '../LanguageContext';

export const LanguageSwitcher: React.FC = () => {
    const { language, setLanguage } = useLanguage();

    const buttonClasses = (lang: 'en' | 'kn') => 
        `px-4 py-2 text-sm font-bold rounded-full transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-white/50 ${
            language === lang 
            ? 'bg-white text-red-600 shadow-md' 
            : 'bg-transparent text-white hover:bg-white/20'
        }`;

    return (
        <div className="absolute top-4 right-4 z-50 bg-black/20 backdrop-blur-sm rounded-full p-1 flex items-center space-x-1">
            <button onClick={() => setLanguage('en')} className={buttonClasses('en')} aria-label="Switch to English">
                EN
            </button>
            <button onClick={() => setLanguage('kn')} className={buttonClasses('kn')} aria-label="Switch to Kannada">
                ಕ
            </button>
        </div>
    );
};
