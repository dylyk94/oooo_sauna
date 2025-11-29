import React from 'react';
import { Key, Wifi, Tv, Coffee } from 'lucide-react';
import { APARTMENT_PRICE } from '../constants';

const Apartments: React.FC = () => {
  return (
    <section id="apartments" className="py-24 relative overflow-hidden bg-sauna-sage">
      {/* Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-10">
         <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/wood-pattern.png')]"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="glass-panel p-8 md:p-16 rounded-[2.5rem] border-white/40 flex flex-col md:flex-row items-center gap-12 bg-sauna-base/80 shadow-xl">
          
          <div className="md:w-1/2">
            <span className="text-sauna-primary font-bold tracking-widest text-sm uppercase">Проживание</span>
            <h2 className="font-display text-4xl md:text-5xl font-bold mt-2 mb-6 text-sauna-text">
              УЮТНЫЕ АПАРТАМЕНТЫ
            </h2>
            <p className="text-sauna-muted text-lg mb-8 leading-relaxed">
              Продлите свой отдых. Комфортабельные апартаменты со всеми удобствами доступны для суточной аренды. 
              Идеально после банных процедур.
            </p>
            
            <div className="flex flex-wrap gap-6 mb-10">
               <div className="flex items-center gap-2 text-sm text-sauna-text font-bold">
                 <Wifi size={20} className="text-sauna-primary" /> Wi-Fi
               </div>
               <div className="flex items-center gap-2 text-sm text-sauna-text font-bold">
                 <Tv size={20} className="text-sauna-primary" /> TV
               </div>
               <div className="flex items-center gap-2 text-sm text-sauna-text font-bold">
                 <Key size={20} className="text-sauna-primary" /> Отд. вход
               </div>
               <div className="flex items-center gap-2 text-sm text-sauna-text font-bold">
                 <Coffee size={20} className="text-sauna-primary" /> Кухня
               </div>
            </div>

            <div className="text-3xl font-display font-bold text-sauna-text mb-2">
              {APARTMENT_PRICE} ₽ <span className="text-base font-normal text-sauna-muted">/ сутки</span>
            </div>
          </div>

          <div className="md:w-1/2 w-full">
            <img 
              src="https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?q=80&w=1000&auto=format&fit=crop" 
              className="w-full h-80 object-cover rounded-3xl shadow-lg border-4 border-white"
              alt="Apartment Interior" 
            />
          </div>

        </div>
      </div>
    </section>
  );
};

export default Apartments;