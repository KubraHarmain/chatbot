export type ParkId = 'bandipur' | 'nagarhole';
export type Language = 'en' | 'kn';

export interface Park {
    id: ParkId;
    imageUrl: string;
}

export interface ChatMessage {
    sender: 'user' | 'bot';
    text: string;
}
