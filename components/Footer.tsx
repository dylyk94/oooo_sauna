import React from 'react';
import { MapPin, Phone, Mail, Instagram } from 'lucide-react';
import { BUSINESS_INFO } from '../constants';

const VkIcon = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg 
    xmlns="http://www.w3.org/2000/svg" 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="none" 
    stroke="currentColor" 
    strokeWidth="2" 
    strokeLinecap="round" 
    strokeLinejoin="round" 
    className={className}
  >
    <path d="M7 19c-4.4 0-5.4-3.5-5.4-3.5 0 0 .1-2.9 1.4-4.8 0 0 1.2-1.7 4.4-1.7 0 0 1.1-.1 1.7.6.6.7 1.2.6 1.7.6s2.8-3.4 2.8-3.4 1.5-.2 2.4.2c.9.4.6 2.4.6 2.4s-.3 3.6 1.6 4.9c1.9 1.3 2.7.3 2.7.3s.9-.9 1.5-2.6c0 0 .6-1.5 1.7-1.4 1.1.1 1.3 1.1 1.3 1.1s-.2 3.8-1.5 6.4c-1.3 2.6-3.8 2.6-3.8 2.6s-1.1.1-2.4-1.2c-1.3-1.3-1.1-3.6-3.6-3.6-2.5 0-3.1 1.4-3.1 1.4s-.2 2.8 1.9 2.9" />
    <path d="M7 19h.1"/>
    <text x="50%" y="65%" dominantBaseline="middle" textAnchor="middle" fontSize="10" stroke="none" fill="currentColor" fontWeight="bold">VK</text>
  </svg>
);

const Footer: React.FC = () => {
  return (
    <footer id="contacts" className="bg-sauna-sage pt-20 pb-10">
      <div className="container mx-auto px-6">
        
        <div className="grid md:grid-cols-2 gap-16 mb-20">
          
          {/* Contact Info */}
          <div>
            <h2 className="font-display text-3xl font-bold text-white mb-8">КОНТАКТЫ</h2>
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div className="bg-white/20 p-2 rounded-lg">
                  <MapPin className="text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-sauna-text">Адрес</h4>
                  <p className="text-sauna-text/80">{BUSINESS_INFO.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-white/20 p-2 rounded-lg">
                   <Phone className="text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-sauna-text">Телефон</h4>
                  <a href={`tel:${BUSINESS_INFO.phone}`} className="text-sauna-text/80 hover:text-white transition-colors">{BUSINESS_INFO.phone}</a>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="bg-white/20 p-2 rounded-lg">
                   <Mail className="text-white" />
                </div>
                <div>
                  <h4 className="font-bold text-sauna-text">Email</h4>
                  <p className="text-sauna-text/80">{BUSINESS_INFO.email}</p>
                </div>
              </div>
            </div>

            <div className="mt-10 p-2 bg-white rounded-2xl shadow-lg">
               <iframe 
                 src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2238.123456789!2d40.976!3d57.000!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zNfKwMDAnMDAuMCJOIDQwwrA1OCczMy42IkU!5e0!3m2!1sen!2sru!4v1600000000000!5m2!1sen!2sru" 
                 width="100%" 
                 height="250" 
                 style={{ border: 0, borderRadius: '12px' }} 
                 loading="lazy"
                 title="Map"
               ></iframe>
            </div>
          </div>

          {/* Booking Form */}
          <div className="bg-sauna-base p-8 rounded-[2rem] shadow-xl border border-white/50">
            <h3 className="font-display text-2xl font-bold mb-2 text-sauna-text">ЗАБРОНИРОВАТЬ</h3>
            <p className="text-sm text-sauna-muted mb-8">Оставьте заявку, и мы перезвоним вам в течение 10 минут.</p>
            
            <form className="space-y-4" onSubmit={(e) => e.preventDefault()}>
              <div>
                <label className="block text-xs font-bold text-sauna-muted mb-1 ml-1">ВАШЕ ИМЯ</label>
                <input type="text" className="w-full bg-white border border-sauna-sage rounded-xl p-3 text-sauna-text focus:border-sauna-primary outline-none transition-colors" placeholder="Иван" />
              </div>
              <div>
                <label className="block text-xs font-bold text-sauna-muted mb-1 ml-1">ТЕЛЕФОН</label>
                <input type="tel" className="w-full bg-white border border-sauna-sage rounded-xl p-3 text-sauna-text focus:border-sauna-primary outline-none transition-colors" placeholder={BUSINESS_INFO.phone} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                 <div>
                    <label className="block text-xs font-bold text-sauna-muted mb-1 ml-1">ДАТА</label>
                    <input type="date" className="w-full bg-white border border-sauna-sage rounded-xl p-3 text-sauna-text focus:border-sauna-primary outline-none transition-colors" />
                 </div>
                 <div>
                    <label className="block text-xs font-bold text-sauna-muted mb-1 ml-1">ГОСТИ</label>
                    <select className="w-full bg-white border border-sauna-sage rounded-xl p-3 text-sauna-text focus:border-sauna-primary outline-none transition-colors">
                      <option>2-4 чел.</option>
                      <option>5-7 чел.</option>
                      <option>8+ чел.</option>
                    </select>
                 </div>
              </div>
              <div className="pt-4">
                <button className="w-full bg-sauna-primary text-white font-bold py-4 hover:bg-sauna-primaryHover transition-colors uppercase tracking-widest text-sm rounded-xl shadow-lg shadow-sauna-primary/20">
                  ОТПРАВИТЬ ЗАЯВКУ
                </button>
              </div>
              <p className="text-[10px] text-center text-sauna-muted">Нажимая кнопку, вы соглашаетесь с обработкой персональных данных</p>
            </form>
          </div>

        </div>

        <div className="border-t border-sauna-text/10 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-sauna-text/60">
          <p>© 2025 БАНИ НА МОСКОВСКОЙ. Все права защищены.</p>
          <div className="flex gap-4 mt-4 md:mt-0">
            {BUSINESS_INFO.vk && (
              <a href={BUSINESS_INFO.vk} target="_blank" rel="noopener noreferrer" className="hover:text-white flex items-center gap-1 group">
                <div className="w-8 h-8 rounded bg-white/20 flex items-center justify-center group-hover:bg-sauna-primary transition-colors text-sauna-text group-hover:text-white">
                   <span className="font-bold text-[10px]">VK</span>
                </div>
              </a>
            )}
            <a href="#" className="flex items-center justify-center w-8 h-8 rounded bg-white/20 text-sauna-text hover:bg-sauna-primary hover:text-white transition-colors"><Instagram size={16} /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;