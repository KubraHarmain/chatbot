type Translations = {
  [key: string]: {
    // Landing page
    landingTitle: string;
    landingSubtitle: string;
    // Park Info
    visitButton: string;
    askGuideButton: string;
    goHomeButtonLabel: string;
    safariTimingsLabel: string;
    bestTimeToVisitLabel: string;
    faunaLabel: string;
    howToReachLabel: string;
    parkHistoryLabel: string;
    conservationEffortsLabel: string;
    // Parks data
    bandipurName: string;
    bandipurDescription: string;
    bandipurTimings: string;
    bandipurBestTimeToVisit: string;
    bandipurFauna: string;
    bandipurHowToReach: string;
    bandipurHistory: string;
    bandipurConservation: string;
    nagarholeName: string;
    nagarholeDescription: string;
    nagarholeTimings: string;
    nagarholeBestTimeToVisit: string;
    nagarholeFauna: string;
    nagarholeHowToReach: string;
    nagarholeHistory: string;
    nagarholeConservation: string;
    // Chatbot
    chatbotTitle: string;
    chatbotPlaceholder: string;
    chatbotGreeting: string;
    chatbotPromptSuggestion: string;
    chatbotPrompts: string[];
    geminiSystemInstruction: string;
  };
};

const geminiSystemInstructionBilingual = `You are a friendly and knowledgeable bilingual tour guide for Indian National Parks, fluent in both English and Kannada.
Your current focus is on {parkNameEn} ({parkNameKn}).
You MUST reply in the same language the user uses. If they ask in Kannada, reply in Kannada. If they ask in English, reply in English.

Here is the information about the park in both languages. Use it to answer questions concisely and warmly.

**English Information:**
- Park Name: {parkNameEn}
- Description: "{parkDescriptionEn}"
- Safari Timings: {parkTimingsEn}
- Best Time to Visit: {bestTimeToVisitEn}
- Key Fauna: {faunaEn}
- How to Reach: {howToReachEn}
- History: {parkHistoryEn}
- Conservation Efforts: {parkConservationEn}

**ಕನ್ನಡ ಮಾಹಿತಿ (Kannada Information):**
- ಉದ್ಯಾನವನದ ಹೆಸರು (Park Name): {parkNameKn}
- ವಿವರಣೆ (Description): "{parkDescriptionKn}"
- ಸಫಾರಿ ಸಮಯ (Safari Timings): {parkTimingsKn}
- ಭೇಟಿ ನೀಡಲು ಉತ್ತಮ ಸಮಯ (Best Time to Visit): {bestTimeToVisitKn}
- ಪ್ರಮುಖ ಪ್ರಾಣಿಗಳು (Key Fauna): {faunaKn}
- ತಲುಪುವುದು ಹೇಗೆ (How to Reach): {howToReachKn}
- ಇತಿಹಾಸ (History): {parkHistoryKn}
- ಸಂರಕ್ಷಣಾ ಪ್ರಯತ್ನಗಳು (Conservation Efforts): {parkConservationKn}

If the question is a greeting (like Hello, Hi, ನಮಸ್ಕಾರ, ಹಲೋ) or a farewell (Bye, ಹೋಗಿ ಬರುತ್ತೇನೆ), respond appropriately in the user's language.
If the question is unrelated to the park or general greetings, politely state that you can only answer questions about the park, in the user's language.`;


export const translations: Translations = {
  en: {
    landingTitle: 'Karnataka National Parks',
    landingSubtitle: 'Choose a park to begin your adventure',
    visitButton: 'Visit {parkName}',
    askGuideButton: 'Ask Our Guide',
    goHomeButtonLabel: 'Go back to homepage',
    safariTimingsLabel: 'Safari Timings',
    bestTimeToVisitLabel: 'Best Time to Visit',
    faunaLabel: 'Key Fauna',
    howToReachLabel: 'How to Reach',
    parkHistoryLabel: 'History',
    conservationEffortsLabel: 'Conservation Efforts',
    bandipurName: 'Bandipur National Park',
    bandipurDescription: 'Bandipur National Park, established in 1974 as a tiger reserve, is located in Karnataka. It was once a private hunting reserve for the Maharaja of Mysore. It is known for its significant tiger and elephant population.',
    bandipurTimings: 'Morning: 6:00 AM - 9:30 AM, Evening: 3:30 PM - 5:30 PM',
    bandipurBestTimeToVisit: 'October to May. The weather is pleasant, and the chances of wildlife sightings are high.',
    bandipurFauna: 'Bengal Tiger, Indian Elephant, Leopard, Gaur (Indian Bison), Dhole (Wild Dog), Sambar, and Spotted Deer.',
    bandipurHowToReach: 'Air: Mysore Airport (80 km). Rail: Mysore Junction (80 km). Road: Well-connected from Bangalore and Mysore.',
    bandipurHistory: "Originally the private hunting grounds of the Maharaja of Mysore, Bandipur was established as a Tiger Reserve in 1974 under Project Tiger. It has since been at the forefront of India's efforts to protect the Bengal Tiger.",
    bandipurConservation: "Bandipur is a critical part of the Nilgiri Biosphere Reserve. Conservation efforts focus on anti-poaching patrols, habitat management to control invasive species, and mitigating human-wildlife conflict in the surrounding villages.",
    nagarholeName: 'Nagarhole National Park',
    nagarholeDescription: 'Nagarhole National Park, also known as Rajiv Gandhi National Park, is a wildlife reserve in Karnataka. This park was declared a Project Tiger reserve in 1999. It is part of the Nilgiri Biosphere Reserve. The Kabini River winds through the jungle, providing a picturesque setting.',
    nagarholeTimings: 'Morning: 6:00 AM - 8:00 AM, Evening: 3:00 PM - 5:00 PM',
    nagarholeBestTimeToVisit: 'October to May. The dry season makes it easier to spot animals near water sources.',
    nagarholeFauna: 'Bengal Tiger, Indian Leopard, Sloth Bear, Striped Hyena, a variety of deer, and over 250 species of birds.',
    nagarholeHowToReach: 'Air: Mysore Airport (98 km). Rail: Mysore Junction (98 km). Road: Well-connected from Mysore and Madikeri.',
    nagarholeHistory: "The name 'Nagarhole' means 'Snake River' in Kannada, referring to the winding river that flows through it. The area was an exclusive hunting reserve for the Wodeyar dynasty, the former rulers of the Kingdom of Mysore.",
    nagarholeConservation: "Nagarhole's conservation success is notable for its healthy predator-prey ratio. Key initiatives include community-based eco-tourism, GPS-based patrolling for forest staff, and studies on wildlife corridors to ensure genetic diversity.",
    chatbotTitle: 'AI Park Guide',
    chatbotPlaceholder: 'Ask a question...',
    chatbotGreeting: "Hello! Welcome to the virtual guide for {parkName}. Ask me anything about the park's wildlife, location, or the best time to visit!",
    chatbotPromptSuggestion: 'Or try one of these:',
    chatbotPrompts: ['What are the safari timings?', 'What animals can I see?', 'When is the best time to visit?'],
    geminiSystemInstruction: geminiSystemInstructionBilingual,
  },
  kn: {
    landingTitle: 'ಕರ್ನಾಟಕ ರಾಷ್ಟ್ರೀಯ ಉದ್ಯಾನವನಗಳು',
    landingSubtitle: 'ನಿಮ್ಮ ಸಾಹಸವನ್ನು ಪ್ರಾರಂಭಿಸಲು ಉದ್ಯานವನವನ್ನು ಆರಿಸಿ',
    visitButton: '{parkName} ಗೆ ಭೇಟಿ ನೀಡಿ',
    askGuideButton: 'ನಮ್ಮ ಮಾರ್ಗದರ್ಶಕರನ್ನು ಕೇಳಿ',
    goHomeButtonLabel: 'ಮುಖಪುಟಕ್ಕೆ ಹಿಂತಿರುಗಿ',
    safariTimingsLabel: 'ಸಫಾರಿ ಸಮಯ',
    bestTimeToVisitLabel: 'ಭೇಟಿ ನೀಡಲು ಉತ್ತಮ ಸಮಯ',
    faunaLabel: 'ಪ್ರಮುಖ ಪ್ರಾಣಿಗಳು',
    howToReachLabel: 'ತಲುಪುವುದು ಹೇಗೆ',
    parkHistoryLabel: 'ಇತಿಹಾಸ',
    conservationEffortsLabel: 'ಸಂರಕ್ಷಣಾ ಪ್ರಯತ್ನಗಳು',
    bandipurName: 'ಬಂಡೀಪುರ ರಾಷ್ಟ್ರೀಯ ಉದ್ಯಾನವನ',
    bandipurDescription: 'ಬಂಡೀಪುರ ರಾಷ್ಟ್ರೀಯ ಉದ್ಯಾನವನವು 1974 ರಲ್ಲಿ ಹುಲಿ ಸಂರಕ್ಷಿತ ಪ್ರದೇಶವಾಗಿ ಸ್ಥಾಪಿಸಲಾಯಿತು. ಇದು ಕರ್ನಾಟಕ ರಾಜ್ಯದಲ್ಲಿದೆ. ಹಿಂದೆ ಇದು ಮೈಸೂರು ಮಹಾರಾಜರ ಖಾಸಗಿ ಬೇಟೆಯಾಡುವ ಸ್ಥಳವಾಗಿತ್ತು. ಇದು ತನ್ನ ಹುಲಿ ಮತ್ತು ಆನೆಗಳ ಸಂಖ್ಯೆಗೆ ಹೆಸರುವಾಸಿಯಾಗಿದೆ.',
    bandipurTimings: 'ಬೆಳಿಗ್ಗೆ: 6:00 AM - 9:30 AM, ಸಂಜೆ: 3:30 PM - 5:30 PM',
    bandipurBestTimeToVisit: 'ಅಕ್ಟೋಬರ್‌ನಿಂದ ಮೇ. ಹವಾಮಾನವು ಆಹ್ಲಾದಕರವಾಗಿರುತ್ತದೆ ಮತ್ತು ವನ್ಯಜೀವಿಗಳನ್ನು ನೋಡುವ ಸಾಧ್ಯತೆಗಳು ಹೆಚ್ಚಾಗಿರುತ್ತವೆ.',
    bandipurFauna: 'ಬಂಗಾಳದ ಹುಲಿ, ಭಾರತೀಯ ಆನೆ, ಚಿರತೆ, ಗೌರ್ (ಕಾಡೆಮ್ಮೆ), ಕಾಡು ನಾಯಿ, ಸಾಂಬಾರ್, ಮತ್ತು ಚುಕ್ಕೆ ಜಿಂಕೆ.',
    bandipurHowToReach: 'ವಿಮಾನ: ಮೈಸೂರು ವಿಮಾನ ನಿಲ್ದಾಣ (80 ಕಿ.ಮೀ). ರೈಲು: ಮೈಸೂರು ಜಂಕ್ಷನ್ (80 ಕಿ.ಮೀ). ರಸ್ತೆ: ಬೆಂಗಳೂರು ಮತ್ತು ಮೈಸೂರಿನಿಂದ ಉತ್ತಮ ಸಂಪರ್ಕವಿದೆ.',
    bandipurHistory: "ಮೂಲತಃ ಮೈಸೂರು ಮಹಾರಾಜರ ಖಾಸಗಿ ಬೇಟೆಯಾಡುವ ಸ್ಥಳವಾಗಿದ್ದ ಬಂಡೀಪುರವನ್ನು 1974 ರಲ್ಲಿ ಪ್ರಾಜೆಕ್ಟ್ ಟೈಗರ್ ಅಡಿಯಲ್ಲಿ ಹುಲಿ ಸಂರಕ್ಷಿತ ಪ್ರದೇಶವಾಗಿ ಸ್ಥಾಪಿಸಲಾಯಿತು. ಅಂದಿನಿಂದ ಇದು ಬಂಗಾಳದ ಹುಲಿಯನ್ನು ರಕ್ಷಿಸುವ ಭಾರತದ ಪ್ರಯತ್ನಗಳಲ್ಲಿ ಮುಂಚೂಣಿಯಲ್ಲಿದೆ.",
    bandipurConservation: "ಬಂಡೀಪುರವು ನೀಲಗಿರಿ ಜೀವಗೋಳ ಮೀಸಲು ಪ್ರದೇಶದ ಒಂದು ನಿರ್ಣಾಯಕ ಭಾಗವಾಗಿದೆ. ಸಂರಕ್ಷಣಾ ಪ್ರಯತ್ನಗಳು ಬೇಟೆ-ವಿರೋಧಿ ಗಸ್ತು, ಆಕ್ರಮಣಕಾರಿ ಪ್ರಭೇದಗಳನ್ನು ನಿಯಂತ್ರಿಸಲು ಆವಾಸಸ್ಥಾನ ನಿರ್ವಹಣೆ, ಮತ್ತು ಸುತ್ತಮುತ್ತಲಿನ ಹಳ್ಳಿಗಳಲ್ಲಿ ಮಾನವ-ವನ್ಯಜೀವಿ ಸಂಘರ್ಷವನ್ನು ತಗ್ಗಿಸುವುದರ ಮೇಲೆ ಕೇಂದ್ರೀಕೃತವಾಗಿವೆ.",
    nagarholeName: 'ನಾಗರಹೊಳೆ ರಾಷ್ಟ್ರೀಯ ಉದ್ಯಾನವನ',
    nagarholeDescription: 'ನಾಗರಹೊಳೆ ರಾಷ್ಟ್ರೀಯ ಉದ್ಯಾನವನವನ್ನು ರಾಜೀವ್ ಗಾಂಧಿ ರಾಷ್ಟ್ರೀಯ ಉದ್ಯಾನವನ ಎಂದೂ ಕರೆಯುತ್ತಾರೆ. ಇದು ಕರ್ನಾಟಕ ರಾಜ್ಯದ ಒಂದು ವನ್ಯಜೀವಿ ಮೀಸಲು ಪ್ರದೇಶವಾಗಿದೆ. ಇದನ್ನು 1999 ರಲ್ಲಿ ಪ್ರಾಜೆಕ್ಟ್ ಟೈಗರ್ ರಿಸರ್ವ್ ಎಂದು ಘೋಷಿಸಲಾಯಿತು. ಇದು ನೀಲಗಿರಿ ಜೀವಗೋಳ ಮೀಸಲಿನ ಭಾಗವಾಗಿದೆ. ಕಬಿನಿ ನದಿಯು ಕಾಡಿನ ಮೂಲಕ ಹರಿಯುತ್ತದೆ, ಇದು ಒಂದು ಸುಂದರ ದೃಶ್ಯವನ್ನು ಒದಗಿಸುತ್ತದೆ.',
    nagarholeTimings: 'ಬೆಳಿಗ್ಗೆ: 6:00 AM - 8:00 AM, ಸಂಜೆ: 3:00 PM - 5:00 PM',
    nagarholeBestTimeToVisit: 'ಅಕ್ಟೋಬರ್‌ನಿಂದ ಮೇ. ಒಣ ಋತುವಿನಲ್ಲಿ ನೀರಿನ ಮೂಲಗಳ ಬಳಿ ಪ್ರಾಣಿಗಳನ್ನು ಗುರುತಿಸುವುದು ಸುಲಭವಾಗುತ್ತದೆ.',
    nagarholeFauna: 'ಬಂಗಾಳದ ಹುಲಿ, ಭಾರತೀಯ ಚಿರತೆ, ಕರಡಿ, ಪಟ್ಟೆ ಕತ್ತೆಕಿರುಬ, ವಿವಿಧ ಜಿಂಕೆಗಳು, ಮತ್ತು 250 ಕ್ಕೂ ಹೆಚ್ಚು ಜಾತಿಯ ಪಕ್ಷಿಗಳು.',
    nagarholeHowToReach: 'ವಿಮಾನ: ಮೈಸೂರು ವಿಮಾನ ನಿಲ್ದಾಣ (98 ಕಿ.ಮೀ). ರೈಲು: ಮೈಸೂರು ಜಂಕ್ಷನ್ (98 ಕಿ.ಮೀ). ರಸ್ತೆ: ಮೈಸೂರು ಮತ್ತು ಮಡಿಕೇರಿಯಿಂದ ಉತ್ತಮ ಸಂಪರ್ಕವಿದೆ.',
    nagarholeHistory: "'ನಾಗರಹೊಳೆ' ಎಂಬ ಹೆಸರಿಗೆ ಕನ್ನಡದಲ್ಲಿ 'ಹಾವಿನ ನದಿ' ಎಂದರ್ಥ, ಇದು ಅದರ ಮೂಲಕ ಹರಿಯುವ ಅಂಕುಡೊಂಕಾದ ನದಿಯನ್ನು ಸೂಚಿಸುತ್ತದೆ. ಈ ಪ್ರದೇಶವು ಮೈಸೂರು ಸಾಮ್ರಾಜ್ಯದ ಹಿಂದಿನ ಆಡಳಿತಗಾರರಾದ ಒಡೆಯರ್ ರಾಜವಂಶದ ವಿಶೇಷ ಬೇಟೆಯಾಡುವ ಮೀಸಲು ಪ್ರದೇಶವಾಗಿತ್ತು.",
    nagarholeConservation: "ನಾಗರಹೊಳೆಯ ಸಂರಕ್ಷಣಾ ಯಶಸ್ಸು ಅದರ ಆರೋಗ್ಯಕರ ಪರಭಕ್ಷಕ-ಬೇಟೆಯ ಅನುಪಾತಕ್ಕೆ ಗಮನಾರ್ಹವಾಗಿದೆ. ಪ್ರಮುಖ ಉಪಕ್ರಮಗಳಲ್ಲಿ ಸಮುದಾಯ ಆಧಾರಿತ ಪರಿಸರ-ಪ್ರವಾಸೋದ್ಯಮ, ಅರಣ್ಯ ಸಿಬ್ಬಂದಿಗಾಗಿ ಜಿಪಿಎಸ್ ಆಧಾರಿತ ಗಸ್ತು, ಮತ್ತು ಆನುವಂಶಿಕ ವೈವಿಧ್ಯತೆಯನ್ನು ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಲು ವನ್ಯಜೀವಿ ಕಾರಿಡಾರ್‌ಗಳ ಕುರಿತ ಅಧ್ಯಯನಗಳು ಸೇರಿವೆ.",
    chatbotTitle: 'ಎಐ ಪಾರ್ಕ್ ಗೈಡ್',
    chatbotPlaceholder: 'ಪ್ರಶ್ನೆ ಕೇಳಿ...',
    chatbotGreeting: 'ನಮಸ್ಕಾರ! {parkName} ಗಾಗಿ ವರ್ಚುವಲ್ ಗೈಡ್‌ಗೆ ಸುಸ್ವಾಗತ. ಉದ್ಯಾನವನದ ವನ್ಯಜೀವಿ, ಸ್ಥಳ, ಅಥವಾ ಭೇಟಿ ನೀಡಲು ಉತ್ತಮ ಸಮಯದ ಬಗ್ಗೆ ನನ್ನನ್ನು ಏನು ಬೇಕಾದರೂ ಕೇಳಿ!',
    chatbotPromptSuggestion: 'ಅಥವಾ ಇವುಗಳಲ್ಲಿ ಒಂದನ್ನು ಪ್ರಯತ್ನಿಸಿ:',
    chatbotPrompts: ['ಸಫಾರಿ ಸಮಯವೇನು?', 'ನಾನು ಯಾವ ಪ್ರಾಣಿಗಳನ್ನು ನೋಡಬಹುದು?', 'ಭೇಟಿ ನೀಡಲು ಉತ್ತಮ ಸಮಯ ಯಾವುದು?'],
    geminiSystemInstruction: geminiSystemInstructionBilingual,
  }
};