import React, { useState, useCallback } from 'react';
import { ParkInfo } from './components/ParkInfo';
import { Chatbot } from './components/Chatbot';
import { LandingPage } from './components/LandingPage';
import { PARKS } from './constants';
import type { ParkId } from './types';
import { LanguageProvider } from './LanguageContext';
import { LanguageSwitcher } from './components/LanguageSwitcher';

const AppContent: React.FC = () => {
    const [view, setView] = useState<'landing' | 'park'>('landing');
    const [currentParkId, setCurrentParkId] = useState<ParkId | null>(null);
    const [isChatbotOpen, setIsChatbotOpen] = useState(false);

    const handleSelectPark = useCallback((parkId: ParkId) => {
        setCurrentParkId(parkId);
        setView('park');
    }, []);
    
    const handleGoHome = useCallback(() => {
        setView('landing');
        setCurrentParkId(null);
    }, []);

    const togglePark = useCallback(() => {
        if (!currentParkId) return;
        setCurrentParkId(prevId => prevId === 'bandipur' ? 'nagarhole' : 'bandipur');
    }, [currentParkId]);

    const openChatbot = useCallback(() => {
        setIsChatbotOpen(true);
    }, []);

    const closeChatbot = useCallback(() => {
        setIsChatbotOpen(false);
    }, []);
    
    const currentPark = currentParkId ? PARKS[currentParkId] : null;
    const otherPark = currentParkId ? PARKS[currentParkId === 'bandipur' ? 'nagarhole' : 'bandipur'] : null;

    return (
        <main className="relative min-h-screen w-full bg-gradient-to-br from-yellow-400 via-red-500 to-yellow-400 flex items-center justify-center p-4 transition-all duration-500">
            <LanguageSwitcher />
            <div className="w-full max-w-7xl mx-auto">
                {view === 'landing' && <LandingPage onSelectPark={handleSelectPark} />}
                {view === 'park' && currentPark && otherPark && (
                    <ParkInfo 
                        park={currentPark} 
                        otherParkId={otherPark.id}
                        onTogglePark={togglePark} 
                        onOpenChatbot={openChatbot} 
                        onGoHome={handleGoHome}
                    />
                )}
            </div>
            {currentPark && (
                <Chatbot 
                    isOpen={isChatbotOpen} 
                    onClose={closeChatbot} 
                    parkContext={currentPark} 
                />
            )}
        </main>
    );
};

const App: React.FC = () => {
    return (
        <LanguageProvider>
            <AppContent />
        </LanguageProvider>
    );
};


export default App;