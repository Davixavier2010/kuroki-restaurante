export type MenuCategory = 'todos' | 'omakase' | 'sashimi' | 'nigiri' | 'quentes' | 'coqueteis';

export interface MenuItem {
  id: string;
  name: string;
  kanji: string;
  category: 'omakase' | 'sashimi' | 'nigiri' | 'quentes' | 'coqueteis';
  description: string;
  price: number;
  isChefSpecial?: boolean;
  allergens?: string[];
  serves?: string;
  imageUrl: string;
}

export interface Reservation {
  id?: string;
  customerName: string;
  phone: string;
  email: string;
  date: string;
  time: string;
  guests: number;
  seatingPreference: 'balcao-omakase' | 'salao-principal' | 'tatame-privativo';
  specialRequests?: string;
  status?: 'pendente' | 'confirmada' | 'cancelada';
  createdAt?: string;
}

export interface ContactMessage {
  id?: string;
  name: string;
  phone: string;
  message: string;
  createdAt?: string;
}
