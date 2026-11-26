import { createClient, type SupabaseClient } from '@supabase/supabase-js';
import type { Reservation, ContactMessage, MenuItem } from '../types/restaurant';
import { MENU_ITEMS } from '../data/menuData';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL || '';
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY || '';

// Security verification: Never allow service_role keys in the client bundle
if (supabaseAnonKey.includes('service_role')) {
  console.error('[Security Warning] Service role key detected in client environment! Only publishable/anon keys must be exposed to the browser.');
}

export const isSupabaseConfigured = Boolean(
  supabaseUrl && 
  supabaseAnonKey && 
  !supabaseUrl.includes('your-supabase-url')
);

export const supabase: SupabaseClient | null = isSupabaseConfigured
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null;

// Local fallback store keys
const STORAGE_KEY_RESERVATIONS = 'kuroki_reservations_db';
const STORAGE_KEY_CONTACTS = 'kuroki_contacts_db';

/**
 * Service to handle restaurant reservations
 */
export async function createReservation(reservation: Reservation): Promise<{ success: boolean; data?: Reservation; error?: string }> {
  // Input sanitation and trim
  const cleanReservation: Reservation = {
    ...reservation,
    customerName: reservation.customerName.trim().slice(0, 100),
    phone: reservation.phone.trim().slice(0, 30),
    email: reservation.email.trim().toLowerCase().slice(0, 120),
    specialRequests: reservation.specialRequests ? reservation.specialRequests.trim().slice(0, 500) : undefined,
    status: 'pendente',
    createdAt: new Date().toISOString()
  };

  if (!cleanReservation.customerName || !cleanReservation.phone || !cleanReservation.date || !cleanReservation.time) {
    return { success: false, error: 'Por favor, preencha todos os campos obrigatórios.' };
  }

  // 1. If Supabase is connected, persist to Supabase Postgres
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from('reservations')
        .insert([{
          customer_name: cleanReservation.customerName,
          phone: cleanReservation.phone,
          email: cleanReservation.email,
          reservation_date: cleanReservation.date,
          reservation_time: cleanReservation.time,
          guests: cleanReservation.guests,
          seating_preference: cleanReservation.seatingPreference,
          special_requests: cleanReservation.specialRequests,
          status: 'pendente'
        }])
        .select()
        .single();

      if (error) {
        console.error('Supabase error creating reservation:', error);
      } else {
        return { success: true, data: { ...cleanReservation, id: data.id } };
      }
    } catch (err) {
      console.error('Unexpected error inserting to Supabase:', err);
    }
  }

  // 2. High-fidelity local storage fallback (for instant demo / preview)
  try {
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEY_RESERVATIONS) || '[]');
    const id = 'res_' + Math.random().toString(36).substring(2, 9);
    const saved = { ...cleanReservation, id };
    existing.unshift(saved);
    localStorage.setItem(STORAGE_KEY_RESERVATIONS, JSON.stringify(existing));
    return { success: true, data: saved };
  } catch {
    return { success: false, error: 'Erro ao salvar reserva localmente.' };
  }
}

/**
 * Service to handle customer contact messages
 */
export async function sendContactMessage(contact: ContactMessage): Promise<{ success: boolean; error?: string }> {
  const cleanContact: ContactMessage = {
    name: contact.name.trim().slice(0, 100),
    phone: contact.phone.trim().slice(0, 30),
    message: contact.message.trim().slice(0, 800),
    createdAt: new Date().toISOString()
  };

  if (!cleanContact.name || !cleanContact.phone || !cleanContact.message) {
    return { success: false, error: 'Por favor, preencha todos os campos da mensagem.' };
  }

  if (supabase) {
    try {
      const { error } = await supabase
        .from('contact_messages')
        .insert([{
          name: cleanContact.name,
          phone: cleanContact.phone,
          message: cleanContact.message
        }]);

      if (!error) {
        return { success: true };
      }
    } catch (err) {
      console.error('Supabase contact error:', err);
    }
  }

  // Local fallback
  try {
    const existing = JSON.parse(localStorage.getItem(STORAGE_KEY_CONTACTS) || '[]');
    existing.unshift({ ...cleanContact, id: 'msg_' + Date.now() });
    localStorage.setItem(STORAGE_KEY_CONTACTS, JSON.stringify(existing));
    return { success: true };
  } catch {
    return { success: false, error: 'Erro ao processar mensagem.' };
  }
}

/**
 * Service to retrieve Menu Items with category filter
 */
export async function fetchMenuItems(category?: string): Promise<MenuItem[]> {
  if (supabase) {
    try {
      let query = supabase.from('menu_items').select('*').order('created_at', { ascending: true });
      if (category && category !== 'todos') {
        query = query.eq('category', category);
      }
      const { data, error } = await query;
      if (!error && data && data.length > 0) {
        return data.map(item => ({
          id: item.id,
          name: item.name,
          kanji: item.kanji || '',
          category: item.category,
          description: item.description,
          price: Number(item.price),
          isChefSpecial: item.is_chef_special,
          allergens: item.allergens || [],
          serves: item.serves,
          imageUrl: item.image_url
        }));
      }
    } catch (e) {
      console.warn('Could not fetch from Supabase, loading seeded menu items:', e);
    }
  }

  // Return curated fallback
  if (!category || category === 'todos') {
    return MENU_ITEMS;
  }
  return MENU_ITEMS.filter(item => item.category === category);
}
