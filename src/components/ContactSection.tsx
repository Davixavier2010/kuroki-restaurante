import React, { useState } from 'react';
import { Phone, MessageCircle, Send, CheckCircle2, AlertCircle } from 'lucide-react';
import { RESTAURANT_INFO } from '../data/menuData';
import { sendContactMessage } from '../lib/supabase';

export const ContactSection: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    message: '',
  });

  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error' | null; text: string }>({
    type: null,
    text: '',
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setFeedback({ type: null, text: '' });

    const result = await sendContactMessage(formData);
    setLoading(false);

    if (result.success) {
      setFeedback({
        type: 'success',
        text: 'Mensagem enviada com sucesso! Nossa equipe retornará o contato o mais breve possível.',
      });
      setFormData({ name: '', phone: '', message: '' });
    } else {
      setFeedback({
        type: 'error',
        text: result.error || 'Erro ao enviar mensagem. Por favor, tente novamente.',
      });
    }
  };

  return (
    <section id="contato" className="py-24 bg-[#0A0B0D] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-block text-xs font-semibold uppercase tracking-[0.25em] text-[#D4A373] mb-3">
            Atendimento Personalizado
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-[#F7F5F0] tracking-tight mb-4">
            Fale com a Concierge Kuroki
          </h2>
          <p className="text-[#9E9B95] text-sm sm:text-base font-light">
            Dúvidas sobre o cardápio, eventos corporativos, reservas para grupos ou pedidos especiais.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Direct Channels Card */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* WhatsApp Big Card */}
            <div className="p-8 rounded-3xl bg-gradient-to-br from-[#121A15] to-[#14171E] border border-[#25D366]/30 shadow-2xl">
              <div className="w-14 h-14 rounded-2xl bg-[#25D366]/20 flex items-center justify-center text-[#25D366] mb-6">
                <MessageCircle className="w-7 h-7" />
              </div>
              <h3 className="font-display text-2xl font-bold text-[#F7F5F0] mb-2">
                Atendimento Rápido WhatsApp
              </h3>
              <p className="text-sm text-[#9E9B95] mb-6 font-light leading-relaxed">
                Converse diretamente com o concierge para tirar dúvidas sobre peixes do dia, harmonização de saquês ou confirmação imediata.
              </p>
              
              <div className="mb-6">
                <span className="text-xs uppercase text-[#D4A373] tracking-widest block mb-1">Linha Oficial</span>
                <span className="font-display text-3xl font-bold text-[#F7F5F0] tracking-wider">
                  {RESTAURANT_INFO.phone}
                </span>
              </div>

              <a
                href={`https://wa.me/${RESTAURANT_INFO.phoneClean}?text=${encodeURIComponent(RESTAURANT_INFO.whatsappMessage)}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-[#0A0B0D] font-bold text-xs uppercase tracking-wider py-4 rounded-xl transition-all shadow-lg shadow-[#25D366]/20"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Conversar no WhatsApp Agora</span>
              </a>
            </div>

            {/* Telephone Call Card */}
            <div className="p-6 rounded-2xl bg-[#14171E] border border-white/5 flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#D4A373]/10 flex items-center justify-center text-[#D4A373]">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-xs text-[#9E9B95] uppercase">Ligação Telefônica</div>
                  <div className="text-sm font-bold text-[#F7F5F0]">{RESTAURANT_INFO.phone}</div>
                </div>
              </div>
              <a
                href={`tel:${RESTAURANT_INFO.phoneClean}`}
                className="text-xs font-semibold uppercase tracking-wider text-[#D4A373] hover:underline"
              >
                Ligar
              </a>
            </div>

          </div>

          {/* Contact Form Card */}
          <div className="lg:col-span-7 bg-[#14171E] border border-[#D4A373]/20 rounded-3xl p-8 sm:p-10 shadow-2xl">
            <h3 className="font-display text-2xl font-bold text-[#F7F5F0] mb-2">
              Envie uma Mensagem
            </h3>
            <p className="text-xs text-[#9E9B95] mb-6">
              Preencha o formulário abaixo. As mensagens são sincronizadas com o banco de dados do Kuroki.
            </p>

            {feedback.type && (
              <div
                className={`mb-6 p-4 rounded-xl flex items-center gap-3 text-xs ${
                  feedback.type === 'success'
                    ? 'bg-[#059669]/20 border border-[#059669]/40 text-[#34D399]'
                    : 'bg-[#C84B31]/20 border border-[#C84B31]/40 text-[#FCA5A5]'
                }`}
              >
                {feedback.type === 'success' ? (
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                ) : (
                  <AlertCircle className="w-5 h-5 shrink-0" />
                )}
                <span>{feedback.text}</span>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-[#ECE8DE] mb-1">
                    Seu Nome *
                  </label>
                  <input
                    id="contact-name"
                    name="contactName"
                    type="text"
                    required
                    placeholder="Como prefere ser chamado?"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-[#1A1D26] border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-[#6E727D] focus:border-[#D4A373] focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-phone" className="block text-xs font-medium text-[#ECE8DE] mb-1">
                    WhatsApp ou Telefone *
                  </label>
                  <input
                    id="contact-phone"
                    name="contactPhone"
                    type="tel"
                    required
                    placeholder="(12) 99999-9999"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-[#1A1D26] border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-[#6E727D] focus:border-[#D4A373] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-msg" className="block text-xs font-medium text-[#ECE8DE] mb-1">
                  Mensagem ou Dúvida *
                </label>
                <textarea
                  id="contact-msg"
                  name="contactMessage"
                  required
                  rows={4}
                  placeholder="Escreva sua solicitação, data desejada para eventos ou dúvidas sobre pratos..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full bg-[#1A1D26] border border-white/10 rounded-xl px-4 py-3 text-xs text-white placeholder-[#6E727D] focus:border-[#D4A373] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 rounded-xl bg-[#D4A373] hover:bg-[#E5B887] text-[#0A0B0D] font-bold text-xs uppercase tracking-wider transition-all shadow-xl shadow-[#D4A373]/20 flex items-center justify-center gap-2 disabled:opacity-50"
              >
                {loading ? (
                  <span>Enviando dados...</span>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Enviar Mensagem ao Kuroki</span>
                  </>
                )}
              </button>
            </form>
          </div>

        </div>

      </div>
    </section>
  );
};
