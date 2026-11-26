import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Sparkles, MessageCircle, AlertCircle, Users, X } from 'lucide-react';
import type { MenuItem, MenuCategory } from '../types/restaurant';
import { MENU_ITEMS, RESTAURANT_INFO } from '../data/menuData';

interface MenuSectionProps {
  onSelectDishForReservation?: (dishName: string) => void;
}

export const MenuSection: React.FC<MenuSectionProps> = ({ onSelectDishForReservation }) => {
  const [activeCategory, setActiveCategory] = useState<MenuCategory>('todos');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItem, setSelectedItem] = useState<MenuItem | null>(null);

  const categories: { key: MenuCategory; label: string; kanji: string }[] = [
    { key: 'todos', label: 'Cardápio Completo', kanji: '全品' },
    { key: 'omakase', label: 'Omakase & Kaiseki', kanji: 'お任せ' },
    { key: 'sashimi', label: 'Sashimis Especiais', kanji: '刺身' },
    { key: 'nigiri', label: 'Niguiris & Akazu', kanji: '握り' },
    { key: 'quentes', label: 'Robata & Quentes', kanji: '炉端焼き' },
    { key: 'coqueteis', label: 'Coquetelaria & Bebidas', kanji: '酒類' },
  ];

  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      // If search query is present, search across entire menu; otherwise filter by active category
      const matchesCategory = searchQuery.trim() !== ''
        ? true
        : (activeCategory === 'todos' || item.category === activeCategory);

      const matchesSearch =
        item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.kanji.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  // Keyboard accessibility: Close dish modal on Escape
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedItem(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section id="cardapio" className="py-24 bg-[#0A0B0D] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-block text-xs font-semibold uppercase tracking-[0.25em] text-[#D4A373] mb-3">
            Menu Sazonal & Criações do Itamae
          </div>
          <h2 className="text-3xl sm:text-5xl font-display font-bold text-[#F7F5F0] tracking-tight mb-4">
            Cardápio Selecionado
          </h2>
          <p className="text-[#9E9B95] text-sm sm:text-base font-light">
            Cada prato é concebido como uma composição estética e sensorial. Ingredientes autênticos com rastreabilidade de origem.
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 mb-12">
          
          {/* Category Tabs */}
          <div className="flex items-center overflow-x-auto max-w-full pb-2 scrollbar-none gap-2 p-1.5 bg-[#12151B] border border-[#D4A373]/15 rounded-full">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setActiveCategory(cat.key)}
                className={`relative px-4 py-2 text-xs font-medium tracking-wide rounded-full whitespace-nowrap transition-all duration-200 ${
                  activeCategory === cat.key
                    ? 'text-[#0A0B0D] font-bold'
                    : 'text-[#9E9B95] hover:text-[#F7F5F0]'
                }`}
              >
                {activeCategory === cat.key && (
                  <motion.div
                    layoutId="activeCategoryPill"
                    className="absolute inset-0 bg-[#D4A373] rounded-full shadow-md"
                    transition={{ type: 'spring', stiffness: 500, damping: 35 }}
                  />
                )}
                <span className="relative z-10 flex items-center gap-1.5">
                  <span className="font-kanji opacity-70 text-[11px]">{cat.kanji}</span>
                  <span>{cat.label}</span>
                </span>
              </button>
            ))}
          </div>

          {/* Quick Search Input */}
          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-[#9E9B95]" />
            <input
              type="text"
              placeholder="Buscar por peixe, trufa, wagyu..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#14171E] text-xs text-[#F7F5F0] placeholder-[#6E727D] pl-10 pr-4 py-2.5 rounded-full border border-white/10 focus:border-[#D4A373] focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-[#9E9B95] hover:text-white"
              >
                Limpar
              </button>
            )}
          </div>
        </div>

        {/* Menu Items Grid */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 bg-[#12141A] rounded-2xl border border-white/5">
            <p className="text-[#9E9B95] text-sm mb-4">Nenhum prato encontrado com o termo "{searchQuery}".</p>
            <button
              onClick={() => { setSearchQuery(''); setActiveCategory('todos'); }}
              className="text-xs uppercase tracking-wider text-[#D4A373] hover:underline"
            >
              Ver todos os pratos
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {filteredItems.map((item) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.3 }}
                key={item.id}
                className="group bg-[#13161D] border border-white/5 hover:border-[#D4A373]/30 rounded-2xl overflow-hidden transition-all duration-300 flex flex-col justify-between hover:shadow-2xl hover:shadow-[#D4A373]/5"
              >
                {/* Image Container with Badge */}
                <div className="relative h-52 overflow-hidden bg-[#0A0B0D]">
                  <img
                    src={item.imageUrl}
                    alt={item.name}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-90 group-hover:opacity-100"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#13161D] via-transparent to-transparent opacity-80" />
                  
                  {/* Chef Special Badge */}
                  {item.isChefSpecial && (
                    <div className="absolute top-3 left-3 bg-[#C84B31] text-[#F7F5F0] text-[10px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-full flex items-center gap-1 shadow-md">
                      <Sparkles className="w-3 h-3" />
                      <span>Especial do Chef</span>
                    </div>
                  )}

                  {/* Kanji Watermark badge */}
                  <div className="absolute top-3 right-3 bg-[#0A0B0D]/80 backdrop-blur-sm border border-white/10 px-2 py-0.5 rounded text-[11px] font-kanji text-[#D4A373]">
                    {item.kanji}
                  </div>

                  {/* Servings badge */}
                  {item.serves && (
                    <div className="absolute bottom-3 left-3 flex items-center gap-1 text-[11px] text-[#ECE8DE]/80 bg-[#0A0B0D]/70 backdrop-blur-sm px-2 py-0.5 rounded">
                      <Users className="w-3 h-3 text-[#D4A373]" />
                      <span>{item.serves}</span>
                    </div>
                  )}
                </div>

                {/* Content */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-2">
                      <h3 className="font-display text-lg font-bold text-[#F7F5F0] group-hover:text-[#D4A373] transition-colors">
                        {item.name}
                      </h3>
                    </div>
                    <p className="text-xs text-[#9E9B95] font-light leading-relaxed line-clamp-3 mb-4">
                      {item.description}
                    </p>
                  </div>

                  <div>
                    {/* Allergens tags */}
                    {item.allergens && item.allergens.length > 0 && (
                      <div className="flex flex-wrap gap-1 mb-4">
                        {item.allergens.map((alg) => (
                          <span
                            key={alg}
                            className="text-[10px] text-[#A8A49C] bg-white/5 px-2 py-0.5 rounded"
                          >
                            Contém: {alg}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Price and Action Footer */}
                    <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                      <div>
                        <span className="text-[10px] text-[#9E9B95] uppercase block">Valor</span>
                        <span className="font-display text-xl font-bold text-[#D4A373]">
                          R$ {item.price.toFixed(2).replace('.', ',')}
                        </span>
                      </div>

                      <div className="flex items-center gap-2">
                        {/* Detail Modal Trigger */}
                        <button
                          onClick={() => setSelectedItem(item)}
                          className="text-xs text-[#ECE8DE] hover:text-[#D4A373] px-3 py-1.5 rounded-lg border border-white/10 hover:border-[#D4A373]/30 transition-colors"
                        >
                          Detalhes
                        </button>

                        {/* WhatsApp Direct Order Button */}
                        <a
                          href={`https://wa.me/${RESTAURANT_INFO.phoneClean}?text=${encodeURIComponent(`Olá! Gostaria de pedir/saber mais sobre o prato: ${item.name} (R$ ${item.price.toFixed(2)})`)}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="bg-[#D4A373] hover:bg-[#E5B887] text-[#0A0B0D] p-2 rounded-lg transition-colors"
                          title="Pedir no WhatsApp"
                          aria-label={`Pedir ${item.name} via WhatsApp`}
                        >
                          <MessageCircle className="w-4 h-4" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

      </div>

      {/* Dish Detail Modal */}
      <AnimatePresence>
        {selectedItem && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedItem(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm"
            />

            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="relative w-full max-w-lg bg-[#14171E] border border-[#D4A373]/30 rounded-2xl overflow-hidden shadow-2xl z-10"
            >
              <div className="relative h-60 bg-[#0A0B0D]">
                <img
                  src={selectedItem.imageUrl}
                  alt={selectedItem.name}
                  className="w-full h-full object-cover"
                />
                <button
                  onClick={() => setSelectedItem(null)}
                  aria-label="Fechar detalhes do prato"
                  className="absolute top-4 right-4 bg-[#0A0B0D]/80 hover:bg-[#C84B31] text-white p-2 rounded-full transition-colors"
                >
                  <X className="w-4 h-4" />
                </button>
                <div className="absolute bottom-3 left-4 bg-[#0A0B0D]/90 border border-[#D4A373]/30 px-3 py-1 rounded text-xs font-kanji text-[#D4A373]">
                  {selectedItem.kanji}
                </div>
              </div>

              <div className="p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-display text-2xl font-bold text-[#F7F5F0]">
                    {selectedItem.name}
                  </h3>
                  <span className="font-display text-2xl font-bold text-[#D4A373]">
                    R$ {selectedItem.price.toFixed(2).replace('.', ',')}
                  </span>
                </div>

                <p className="text-sm text-[#A8A49C] leading-relaxed mb-6 font-light">
                  {selectedItem.description}
                </p>

                {selectedItem.allergens && (
                  <div className="p-3 bg-[#1C2029] rounded-xl mb-6 border border-white/5">
                    <div className="flex items-center gap-2 text-xs text-[#D4A373] mb-1 font-semibold">
                      <AlertCircle className="w-4 h-4" />
                      <span>Informações para Alérgicos</span>
                    </div>
                    <p className="text-xs text-[#9E9B95]">
                      Este prato contém ou pode conter traços de: {selectedItem.allergens.join(', ')}.
                    </p>
                  </div>
                )}

                <div className="flex gap-3">
                  <a
                    href={`https://wa.me/${RESTAURANT_INFO.phoneClean}?text=${encodeURIComponent(`Olá! Gostaria de encomendar ou tirar dúvidas sobre o prato: ${selectedItem.name} (R$ ${selectedItem.price.toFixed(2)})`)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#20ba59] text-[#0A0B0D] font-bold text-xs uppercase tracking-wider py-3.5 rounded-xl transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Pedir pelo WhatsApp ({RESTAURANT_INFO.phone})</span>
                  </a>

                  {onSelectDishForReservation && (
                    <button
                      onClick={() => {
                        onSelectDishForReservation(selectedItem.name);
                        setSelectedItem(null);
                      }}
                      className="px-4 py-3.5 bg-[#D4A373] hover:bg-[#E5B887] text-[#0A0B0D] text-xs font-bold uppercase rounded-xl transition-colors"
                    >
                      Reservar com este Prato
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
