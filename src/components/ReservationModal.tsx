import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Calendar, CheckCircle2, AlertCircle, Phone, Sparkles } from 'lucide-react';
import type { Reservation } from '../types/restaurant';
import { createReservation } from '../lib/supabase';
import { RESTAURANT_INFO } from '../data/menuData';

interface ReservationModalProps {
  isOpen: boolean;
  onClose: () => void;
  preselectedDish?: string;
}

export const ReservationModal: React.FC<ReservationModalProps> = ({
  isOpen,
  onClose,
  preselectedDish
}) => {
  const [formData, setFormData] = useState<Reservation>({
    customerName: '',
    phone: '',
    email: '',
    date: '',
    time: '20:00',
    guests: 2,
    seatingPreference: 'balcao-omakase',
    specialRequests: preselectedDish ? `Gostaria de incluir: ${preselectedDish}` : '',
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error' | null; message: string }>({
    type: null,
    message: '',
  });
  const [confirmedReservation, setConfirmedReservation] = useState<Reservation | null>(null);

  // Keyboard accessibility: Close reservation modal on Escape
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        resetForm();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStatus({ type: null, message: '' });

    if (!formData.customerName || !formData.phone || !formData.date || !formData.time) {
      setStatus({ type: 'error', message: 'Por favor, preencha todos os campos obrigatórios.' });
      setLoading(false);
      return;
    }

    const result = await createReservation(formData);
    setLoading(false);

    if (result.success && result.data) {
      setStatus({ type: 'success', message: 'Sua solicitação de reserva foi registrada com sucesso!' });
      setConfirmedReservation(result.data);
    } else {
      setStatus({ type: 'error', message: result.error || 'Erro ao registrar reserva. Tente novamente.' });
    }
  };

  const resetForm = () => {
    setConfirmedReservation(null);
    setStatus({ type: null, message: '' });
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetForm}
            className="fixed inset-0 bg-black/85 backdrop-blur-md"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-xl bg-[#12141A] border border-[#D4A373]/30 rounded-3xl p-6 sm:p-8 shadow-2xl z-10 max-h-[90vh] overflow-y-auto"
          >
            {/* Close Button */}
            <button
              onClick={resetForm}
              className="absolute top-5 right-5 text-[#9E9B95] hover:text-[#F7F5F0] bg-white/5 hover:bg-white/10 p-2 rounded-full transition-colors"
              aria-label="Fechar janela de reserva"
            >
              <X className="w-5 h-5" />
            </button>

            {confirmedReservation ? (
              /* Success View */
              <div className="text-center py-6">
                <div className="w-16 h-16 bg-[#059669]/20 border border-[#059669]/40 rounded-full flex items-center justify-center mx-auto mb-4 text-[#34D399]">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F7F5F0] mb-2">
                  Reserva Solicitada!
                </h3>
                <p className="text-sm text-[#9E9B95] mb-6 max-w-md mx-auto">
                  Obrigado, <strong className="text-white">{confirmedReservation.customerName}</strong>. Nossa equipe entrará em contato via WhatsApp no número <strong className="text-[#D4A373]">{confirmedReservation.phone}</strong> para confirmar a disponibilidade da mesa.
                </p>

                <div className="bg-[#181B22] p-4 rounded-2xl border border-white/5 text-left text-xs space-y-2 mb-6">
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-[#9E9B95]">Código de Referência:</span>
                    <span className="font-mono text-[#D4A373] font-bold">{confirmedReservation.id}</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-[#9E9B95]">Data & Horário:</span>
                    <span className="text-white">{confirmedReservation.date} às {confirmedReservation.time}h</span>
                  </div>
                  <div className="flex justify-between border-b border-white/5 pb-2">
                    <span className="text-[#9E9B95]">Pessoas:</span>
                    <span className="text-white">{confirmedReservation.guests} pessoa(s)</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-[#9E9B95]">Espaço:</span>
                    <span className="text-[#D4A373] uppercase">{confirmedReservation.seatingPreference.replace('-', ' ')}</span>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-3">
                  <a
                    href={`https://wa.me/${RESTAURANT_INFO.phoneClean}?text=${encodeURIComponent(`Olá! Acabei de solicitar a reserva (Ref: ${confirmedReservation.id}) para ${confirmedReservation.customerName} no dia ${confirmedReservation.date} às ${confirmedReservation.time}h.`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 bg-[#25D366] hover:bg-[#20ba59] text-[#0A0B0D] font-bold text-xs uppercase tracking-wider py-3.5 rounded-xl transition-colors flex items-center justify-center gap-2"
                  >
                    <Phone className="w-4 h-4" />
                    <span>Avisar no WhatsApp ({RESTAURANT_INFO.phone})</span>
                  </a>
                  <button
                    onClick={resetForm}
                    className="px-6 py-3.5 bg-white/10 hover:bg-white/15 text-white text-xs font-semibold rounded-xl transition-colors"
                  >
                    Concluir
                  </button>
                </div>
              </div>
            ) : (
              /* Booking Form */
              <div>
                <div className="mb-6">
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4A373] mb-1">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Experiência Exclusiva</span>
                  </div>
                  <h3 className="font-display text-2xl sm:text-3xl font-bold text-[#F7F5F0]">
                    Agendar Reserva de Mesa
                  </h3>
                  <p className="text-xs text-[#9E9B95] mt-1">
                    Atendimento preferencial no Balcão Omakase ou mesas no salão. Confirmação direta pelo número{' '}
                    <strong className="text-[#D4A373]">{RESTAURANT_INFO.phone}</strong>.
                  </p>
                </div>

                {status.type === 'error' && (
                  <div className="mb-4 p-3 bg-[#C84B31]/15 border border-[#C84B31]/40 rounded-xl flex items-center gap-2 text-xs text-[#FCA5A5]">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{status.message}</span>
                  </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name and Phone */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="res-name" className="block text-xs font-medium text-[#ECE8DE] mb-1">
                        Nome Completo *
                      </label>
                      <input
                        id="res-name"
                        name="customerName"
                        type="text"
                        required
                        placeholder="Ex: Carlos Silva"
                        value={formData.customerName}
                        onChange={(e) => setFormData({ ...formData, customerName: e.target.value })}
                        className="w-full bg-[#181B22] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-[#6E727D] focus:border-[#D4A373] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label htmlFor="res-phone" className="block text-xs font-medium text-[#ECE8DE] mb-1">
                        WhatsApp / Celular com DDD *
                      </label>
                      <input
                        id="res-phone"
                        name="phone"
                        type="tel"
                        required
                        placeholder="(12) 99999-9999"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-[#181B22] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-[#6E727D] focus:border-[#D4A373] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label htmlFor="res-email" className="block text-xs font-medium text-[#ECE8DE] mb-1">
                      E-mail para confirmação
                    </label>
                    <input
                      id="res-email"
                      name="email"
                      type="email"
                      placeholder="seu.email@exemplo.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#181B22] border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-[#6E727D] focus:border-[#D4A373] focus:outline-none"
                    />
                  </div>

                  {/* Date, Time and Guests */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div>
                      <label htmlFor="res-date" className="block text-xs font-medium text-[#ECE8DE] mb-1">
                        Data *
                      </label>
                      <div className="relative">
                        <input
                          id="res-date"
                          name="date"
                          type="date"
                          required
                          value={formData.date}
                          onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                          className="w-full bg-[#181B22] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:border-[#D4A373] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#ECE8DE] mb-1">
                        Horário *
                      </label>
                      <select
                        value={formData.time}
                        onChange={(e) => setFormData({ ...formData, time: e.target.value })}
                        className="w-full bg-[#181B22] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:border-[#D4A373] focus:outline-none"
                      >
                        <option value="19:00">19:00 (1º Turno)</option>
                        <option value="19:30">19:30</option>
                        <option value="20:00">20:00</option>
                        <option value="20:30">20:30</option>
                        <option value="21:30">21:30 (2º Turno)</option>
                        <option value="22:00">22:00</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-[#ECE8DE] mb-1">
                        Convidados
                      </label>
                      <select
                        value={formData.guests}
                        onChange={(e) => setFormData({ ...formData, guests: Number(e.target.value) })}
                        className="w-full bg-[#181B22] border border-white/10 rounded-xl px-3 py-2 text-xs text-white focus:border-[#D4A373] focus:outline-none"
                      >
                        {[1, 2, 3, 4, 5, 6, 8, 10].map((num) => (
                          <option key={num} value={num}>
                            {num} {num === 1 ? 'pessoa' : 'pessoas'}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Seating Preference */}
                  <div>
                    <label className="block text-xs font-medium text-[#ECE8DE] mb-1">
                      Preferência de Ambiente
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {[
                        { key: 'balcao-omakase', label: 'Balcão Omakase', sub: 'Exclusivo 12 lug.' },
                        { key: 'salao-principal', label: 'Salão Principal', sub: 'Mesas confortáveis' },
                        { key: 'tatame-privativo', label: 'Tatame Privado', sub: 'Experiência Zashiki' },
                      ].map((seat) => (
                        <button
                          key={seat.key}
                          type="button"
                          onClick={() => setFormData({ ...formData, seatingPreference: seat.key as any })}
                          className={`p-2.5 rounded-xl border text-left transition-all ${
                            formData.seatingPreference === seat.key
                              ? 'border-[#D4A373] bg-[#D4A373]/10 text-white'
                              : 'border-white/5 bg-[#181B22] text-[#9E9B95] hover:border-white/20'
                          }`}
                        >
                          <div className="text-xs font-semibold">{seat.label}</div>
                          <div className="text-[10px] text-[#A8A49C]">{seat.sub}</div>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Special Requests */}
                  <div>
                    <label className="block text-xs font-medium text-[#ECE8DE] mb-1">
                      Restrições alimentares ou pedidos especiais
                    </label>
                    <textarea
                      rows={2}
                      placeholder="Ex: Alergia a crustáceos, aniversário de casamento, preferência por atum..."
                      value={formData.specialRequests}
                      onChange={(e) => setFormData({ ...formData, specialRequests: e.target.value })}
                      className="w-full bg-[#181B22] border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white placeholder-[#6E727D] focus:border-[#D4A373] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-4 rounded-xl bg-[#D4A373] hover:bg-[#E5B887] text-[#0A0B0D] font-bold text-xs uppercase tracking-wider transition-all shadow-xl shadow-[#D4A373]/20 flex items-center justify-center gap-2 mt-2 disabled:opacity-50"
                  >
                    {loading ? (
                      <span>Registrando no Supabase...</span>
                    ) : (
                      <>
                        <Calendar className="w-4 h-4" />
                        <span>Confirmar Solicitação de Reserva</span>
                      </>
                    )}
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
