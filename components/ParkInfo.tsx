import React, { useState, useEffect } from 'react';
import type { Park, ParkId } from '../types';
import { useTranslations } from '../useTranslations';

interface ParkInfoProps {
    park: Park;
    otherParkId: ParkId;
    onTogglePark: () => void;
    onOpenChatbot: () => void;
    onGoHome: () => void;
}

const ChatIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M18 10c0 3.866-3.582 7-8 7a8.839 8.839 0 01-4.083-.98L2 17l1.13-3.081A6.995 6.995 0 012 10c0-3.866 3.582-7 8-7s8 3.134 8 7zM4.415 12.351A5.001 5.001 0 0010 15c2.757 0 5-2.243 5-5s-2.243-5-5-5-5 2.243-5 5c0 1.01.302 1.94.815 2.724l-.27.74-.74 2.035 2.036-.74.74-.27z" clipRule="evenodd" />
    </svg>
);

const SwitchIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8 7a1 1 0 100 2h5.586l-1.293 1.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L13.586 9H8zm2 6a1 1 0 011-1h-5.586l1.293-1.293a1 1 0 111.414-1.414l-3 3a1 1 0 010 1.414l3 3a1 1 0 01-1.414-1.414L6.414 13H10a1 1 0 011-1z" clipRule="evenodd" />
    </svg>
);

const HomeIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path d="M10.707 2.293a1 1 0 00-1.414 0l-7 7a1 1 0 001.414 1.414L4 10.414V17a1 1 0 001 1h2a1 1 0 001-1v-2a1 1 0 011-1h2a1 1 0 011 1v2a1 1 0 001 1h2a1 1 0 001-1v-6.586l.293.293a1 1 0 001.414-1.414l-7-7z" />
    </svg>
);

const ClockIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.414-1.415L11 9.586V6z" clipRule="evenodd" />
    </svg>
);

const CalendarIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M6 2a1 1 0 00-1 1v1H4a2 2 0 00-2 2v10a2 2 0 002 2h12a2 2 0 002-2V6a2 2 0 00-2-2h-1V3a1 1 0 10-2 0v1H7V3a1 1 0 00-1-1zm0 5a1 1 0 000 2h8a1 1 0 100-2H6z" clipRule="evenodd" />
    </svg>
);

const PawIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path d="M18 10a1 1 0 00-1.157-.982C15.829 8.883 15 8.214 15 7.222V7a3 3 0 00-3-3H8a3 3 0 00-3 3v.222c0 .992-.828 1.661-1.843 1.796A1 1 0 002 10v2a1 1 0 001 1h1v1.5a1.5 1.5 0 003 0V13h4v1.5a1.5 1.5 0 003 0V13h1a1 1 0 001-1v-2zM8 7a1 1 0 011-1h2a1 1 0 110 2H9a1 1 0 01-1-1zm1 5a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm4.5-1.5a1.5 1.5 0 10-3 0 1.5 1.5 0 003 0z" />
    </svg>
);

const MapIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M12 1.586l-4 4v12.828l4-4V1.586zM10 18.414L6 14.414V1.586L10 5.586v12.828zM16 1.586l-4 4v12.828l4-4V1.586z" clipRule="evenodd" />
    </svg>
);

const HistoryIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path d="M10 4.875c-1.028-.646-2.384-1-3.75-1S3.472 4.23 2.5 4.875v9.25C3.472 13.479 4.884 13 6.25 13s2.778.479 3.75 1.125V4.875z" />
        <path d="M17.5 4.875C16.528 4.23 15.116 4 13.75 4s-2.778.479-3.75 1.125v9.25c.972.646 2.384 1 3.75 1s2.778-.479 3.75-1.125v-9.25z" />
    </svg>
);

const ConservationIcon: React.FC = () => (
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 mr-2" viewBox="0 0 20 20" fill="currentColor">
        <path fillRule="evenodd" d="M10 18.25c-4.136-1.075-7.5-4.83-7.5-9.75 0-1.012.138-1.99.387-2.91A9.956 9.956 0 0110 2.454a9.956 9.956 0 017.113 2.936c.249.92.387 1.9.387 2.91 0 4.92-3.364 8.675-7.5 9.75zM8.28 10.22a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.06 0l4.25-4.25a.75.75 0 00-1.06-1.06L9 11.94l-1.72-1.72z" clipRule="evenodd" />
    </svg>
);

const InfoCard: React.FC<{ icon: React.ReactNode; title: string; children: React.ReactNode }> = ({ icon, title, children }) => (
    <div className="bg-yellow-500/10 rounded-lg p-4">
        <h3 className="text-lg font-semibold text-yellow-800 flex items-center mb-2">
            {icon}
            {title}
        </h3>
        <p className="text-yellow-700 text-sm leading-relaxed">{children}</p>
    </div>
);


export const ParkInfo: React.FC<ParkInfoProps> = ({ park, otherParkId, onTogglePark, onOpenChatbot, onGoHome }) => {
    const t = useTranslations();
    const [currentImageIndex, setCurrentImageIndex] = useState(0);

    const parkName = t[`${park.id}Name` as keyof typeof t] as string;
    const parkDescription = t[`${park.id}Description` as keyof typeof t] as string;
    const otherParkName = t[`${otherParkId}Name` as keyof typeof t] as string;
    const parkTimings = t[`${park.id}Timings` as keyof typeof t] as string;
    const bestTimeToVisit = t[`${park.id}BestTimeToVisit` as keyof typeof t] as string;
    const fauna = t[`${park.id}Fauna` as keyof typeof t] as string;
    const howToReach = t[`${park.id}HowToReach` as keyof typeof t] as string;
    const parkHistory = t[`${park.id}History` as keyof typeof t] as string;
    const parkConservation = t[`${park.id}Conservation` as keyof typeof t] as string;
    const visitButtonText = t.visitButton.replace('{parkName}', otherParkName);

    const parkImageUrls = park.id === 'bandipur' ? [
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSu3xPsoSy28kmySDx0i366z_dpujyEWWEkUA&s',
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSBA96vJWzWIkI3SazesrXKotVswb8XfzRJ6A&s',
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRsV0fEbwrdRa3nWVz63l9IUndN-gZah8tE0Q&s'
    ] : [
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTJS2yVJ35CC-Jo2saVIAQ9vktStuZo9t6WxA&s',
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTiN1JATYgcRxe6G68FbOAkpdiXlLeeqh9pYg&s',
        'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQX_tHvOXwiIvfKQmIJ3WsUrr6Tw7vLAjwgTg&s'
    ];
    
    // Reset image index when park changes
    useEffect(() => {
        setCurrentImageIndex(0);
    }, [park.id]);

    const nextImage = () => setCurrentImageIndex((prev) => (prev + 1) % parkImageUrls.length);
    const prevImage = () => setCurrentImageIndex((prev) => (prev - 1 + parkImageUrls.length) % parkImageUrls.length);


    return (
        <div className="bg-white/70 backdrop-blur-lg rounded-3xl shadow-2xl p-6 md:p-10 w-full transition-all duration-500 overflow-hidden">
             <button 
                onClick={onGoHome} 
                className="absolute top-4 right-28 sm:right-32 flex items-center bg-white/50 text-gray-700 font-semibold px-4 py-2 rounded-full shadow-md hover:bg-white/80 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-opacity-75 z-20"
                aria-label={t.goHomeButtonLabel}
            >
                <HomeIcon />
            </button>
            <div className="flex flex-col lg:flex-row gap-8 lg:gap-12">
                <div className="lg:w-1/2 relative group">
                     <div className="relative w-full h-64 md:h-96 rounded-2xl shadow-lg overflow-hidden">
                        {parkImageUrls.map((url, index) => (
                             <img 
                                key={`${park.id}-${index}`}
                                src={url} 
                                alt={`${parkName} gallery image ${index + 1}`}
                                className={`absolute top-0 left-0 w-full h-full object-cover transition-opacity duration-700 ease-in-out ${index === currentImageIndex ? 'opacity-100' : 'opacity-0'}`}
                            />
                        ))}
                    </div>
                    
                    <button onClick={prevImage} className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/30 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 hover:bg-black/50">
                        &#10094;
                    </button>
                    <button onClick={nextImage} className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/30 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 hover:bg-black/50">
                        &#10095;
                    </button>
                    <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex space-x-2">
                        {parkImageUrls.map((_, index) => (
                             <div key={index} onClick={() => setCurrentImageIndex(index)} className={`w-2 h-2 rounded-full cursor-pointer transition-colors duration-300 ${index === currentImageIndex ? 'bg-white' : 'bg-white/50'}`}></div>
                        ))}
                    </div>

                </div>
                <div className="lg:w-1/2 flex flex-col justify-center animate-slide-in-up">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mb-4">{parkName}</h1>
                    <p className="text-gray-600 text-base md:text-lg leading-relaxed mb-6">
                        {parkDescription}
                    </p>
                    
                    <div className="flex flex-col sm:flex-row gap-4">
                         <button onClick={onTogglePark} className="flex items-center justify-center bg-yellow-500 text-white font-semibold px-6 py-3 rounded-full shadow-lg hover:bg-yellow-600 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-yellow-400 focus:ring-opacity-75">
                            <SwitchIcon /> {visitButtonText}
                        </button>
                        <button onClick={onOpenChatbot} className="flex items-center justify-center bg-red-500 text-white font-semibold px-6 py-3 rounded-full shadow-lg hover:bg-red-600 transition-all duration-300 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-red-400 focus:ring-opacity-75">
                            <ChatIcon /> {t.askGuideButton}
                        </button>
                    </div>
                </div>
            </div>
            <div className="mt-10 pt-8 border-t border-yellow-500/30 animate-fade-in">
                 <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                    <InfoCard icon={<ClockIcon />} title={t.safariTimingsLabel}>{parkTimings}</InfoCard>
                    <InfoCard icon={<CalendarIcon />} title={t.bestTimeToVisitLabel}>{bestTimeToVisit}</InfoCard>
                    <InfoCard icon={<PawIcon />} title={t.faunaLabel}>{fauna}</InfoCard>
                    <InfoCard icon={<MapIcon />} title={t.howToReachLabel}>{howToReach}</InfoCard>
                </div>
            </div>
            <div className="mt-10 pt-8 border-t border-yellow-500/30 animate-fade-in" style={{ animationDelay: '0.4s' }}>
                 <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <InfoCard icon={<HistoryIcon />} title={t.parkHistoryLabel}>
                        {parkHistory}
                    </InfoCard>
                    <InfoCard icon={<ConservationIcon />} title={t.conservationEffortsLabel}>
                        {parkConservation}
                    </InfoCard>
                </div>
            </div>
            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; }
                    to { opacity: 1; }
                }
                .animate-fade-in {
                    animation: fade-in 0.8s 0.2s ease-out forwards;
                    opacity: 0;
                }
                @keyframes slide-in-up {
                    from { opacity: 0; transform: translateY(20px); }
                    to { opacity: 1; transform: translateY(0); }
                }
                .animate-slide-in-up {
                    animation: slide-in-up 0.6s ease-out forwards;
                }
            `}</style>
        </div>
    );
};