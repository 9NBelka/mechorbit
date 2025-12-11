import React, { useState } from 'react';
import { Camera, Map, BarChart3, Wrench, ChevronRight, CheckCircle2, Menu, X, Smartphone, Globe, Search, ClipboardCheck, Bell, ArrowRight, XCircle, Check, Clock, Layers } from 'lucide-react';
import { Button } from './components/ui/Button';
import { DashboardMockup } from './components/DashboardMockup';
import { AIChatBot } from './components/AIChatBot';
import { FAQ } from './components/FAQ';

// Modal for Lead Gen
const DemoModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-brand-900 border border-brand-700 rounded-2xl w-full max-w-md p-8 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-white">
          <X size={24} />
        </button>
        <div className="text-center mb-6">
          <div className="mx-auto w-12 h-12 bg-brand-500/20 rounded-full flex items-center justify-center mb-4">
            <Wrench className="text-brand-500" />
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">Отримати Демо</h3>
          <p className="text-slate-300">Залиште контакти, і ми покажемо, як MECHorbit змінить ваш бізнес.</p>
        </div>
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Дякуємо! Ми зв\'яжемось з вами.'); onClose(); }}>
          <input type="text" placeholder="Ваше ім'я" className="w-full bg-brand-darker border border-brand-800 rounded-lg px-4 py-3 text-white focus:border-brand-500 focus:outline-none" required />
          <input type="tel" placeholder="Телефон" className="w-full bg-brand-darker border border-brand-800 rounded-lg px-4 py-3 text-white focus:border-brand-500 focus:outline-none" required />
          <Button fullWidth type="submit">Надіслати заявку</Button>
        </form>
      </div>
    </div>
  );
};

// Modal for Verification
const VerifyModal = ({ isOpen, onClose }: { isOpen: boolean; onClose: () => void }) => {
  if (!isOpen) return null;
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      <div className="absolute inset-0 bg-black/80 backdrop-blur-sm" onClick={onClose}></div>
      <div className="relative bg-brand-900 border border-brand-700 rounded-2xl w-full max-w-md p-8 shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        <button onClick={onClose} className="absolute top-4 right-4 text-slate-400 hover:text-white">
          <X size={24} />
        </button>
        <div className="text-center mb-6">
          <div className="mx-auto w-12 h-12 bg-green-500/20 rounded-full flex items-center justify-center mb-4">
            <Search className="text-green-500" />
          </div>
          <h3 className="text-2xl font-bold text-white mb-2">Знайдіть своє СТО</h3>
          <p className="text-slate-300">Введіть назву або адресу, щоб перевірити наявність вашого сервісу в базі.</p>
        </div>
        <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); alert('Пошук...'); setTimeout(() => { alert('СТО знайдено! Переходимо до верифікації.'); onClose(); }, 1000); }}>
          <div className="relative">
            <input type="text" placeholder="Назва СТО або адреса" className="w-full bg-brand-darker border border-brand-800 rounded-lg pl-10 pr-4 py-3 text-white focus:border-green-500 focus:outline-none" required />
            <Search className="absolute left-3 top-3.5 text-slate-500" size={18} />
          </div>
          <Button fullWidth variant="secondary" className="bg-green-600 hover:bg-green-500 text-white border-none" type="submit">Пошук</Button>
        </form>
      </div>
    </div>
  );
};

const App: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isVerifyModalOpen, setIsVerifyModalOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const openDemo = () => setIsModalOpen(true);
  const openVerify = () => setIsVerifyModalOpen(true);

  return (
    <div className="min-h-screen font-sans bg-brand-darker text-slate-100 overflow-x-hidden selection:bg-brand-500/30">
      
      {/* Navigation */}
      <nav className="fixed w-full z-50 bg-brand-darker/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-brand-500 rounded-lg flex items-center justify-center transform rotate-3">
                <Wrench className="text-white" size={20} />
              </div>
              <span className="text-xl font-bold tracking-tight text-white">MECHorbit</span>
            </div>
            
            <div className="hidden md:block">
              <Button onClick={openDemo} size="sm">Запросити демо-доступ</Button>
            </div>

            <div className="md:hidden">
              <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="text-slate-300">
                {isMobileMenuOpen ? <X /> : <Menu />}
              </button>
            </div>
          </div>
        </div>
        {/* Mobile Menu */}
        {isMobileMenuOpen && (
           <div className="md:hidden bg-brand-900 p-4 border-b border-brand-800 space-y-2">
             <Button onClick={() => {openDemo(); setIsMobileMenuOpen(false)}} fullWidth>Запросити демо-доступ</Button>
             <Button onClick={() => {openVerify(); setIsMobileMenuOpen(false)}} variant="outline" fullWidth>Верифікувати СТО</Button>
           </div>
        )}
      </nav>

      {/* Block 1: Hero */}
      <section className="relative pt-32 pb-20 lg:pt-48 lg:pb-32 overflow-hidden">
        {/* Background Gradients */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-brand-600/20 blur-[120px] rounded-full pointer-events-none"></div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          
          {/* Hero Badge (Social Proof) */}
          <div className="inline-flex items-center gap-2 bg-brand-900/40 border border-brand-500/30 rounded-full px-4 py-1.5 mb-8 backdrop-blur-md animate-in fade-in slide-in-from-bottom-4 duration-700">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-green-500"></span>
            </span>
            <span className="text-xs md:text-sm font-medium text-brand-100">Вже 70+ СТО в листі очікування</span>
          </div>

          <h1 className="text-4xl md:text-6xl lg:text-7xl font-extrabold tracking-tight mb-8 text-white">
            Втомилися керувати бізнесом<br className="hidden md:block" />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-400 to-cyan-300"> на основі здогадок?</span>
          </h1>
          <p className="max-w-3xl mx-auto text-lg md:text-xl text-slate-400 mb-10 leading-relaxed">
            Ми теж. Тому ми, як власники власної мережі СТО, створили MECHorbit — єдину операційну систему, яка дає не просто облік, а кришталеву ясність, що веде до прогнозованого прибутку. <br className="hidden md:block"/>
            Подивіться на свій бізнес так, як ви його ще ніколи не бачили.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button size="lg" onClick={openDemo} className="group">
              🚀 Запросити персональне демо
              <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
            </Button>
          </div>
        </div>
      </section>

      {/* Block 2: Control Center */}
      <section className="py-24 bg-brand-dark relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">Це не CRM. Це ваш пульт управління прибутком.</h2>
            <p className="text-xl text-slate-400 max-w-2xl mx-auto">
              MECHorbit перетворює хаос щоденних операцій на зрозумілий дашборд з ключовими показниками, де ви бачите свій бізнес як на долоні.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-20">
             {/* Left Text Features */}
             <div className="space-y-12">
                <div className="relative pl-8 border-l-2 border-brand-500/30 hover:border-brand-500 transition-colors">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-brand-500"></div>
                  <h3 className="text-2xl font-bold text-white mb-3 flex items-center gap-2">
                    <Camera className="text-brand-400" /> AI-контроль ефективності
                  </h3>
                  <p className="text-slate-400 leading-relaxed">
                    Наші AI-камери автоматично фіксують не просто візити, а й "втрачені" години у простоях. 
                    Ви бачите реальну ефективність кожного робочого поста і точно знаєте, де ви втрачаєте гроші.
                  </p>
                </div>

                <div className="relative pl-8 border-l-2 border-brand-500/30 hover:border-brand-500 transition-colors">
                  <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-brand-900 border border-brand-500"></div>
                  <h3 className="text-2xl font-bold text-white mb-3 flex items-center gap-2">
                    <BarChart3 className="text-brand-400" /> Ключові KPI на долоні
                  </h3>
                  <p className="text-slate-400 leading-relaxed">
                    Середній час обслуговування, кількість візитів, завантаженість — вся аналітика на одному екрані. 
                    Ви приймаєте рішення на основі фактів, а не інтуїції.
                  </p>
                </div>
             </div>

             {/* Right Visual (Dashboard) */}
             <div className="relative">
                <div className="absolute -inset-1 bg-gradient-to-r from-brand-500 to-cyan-500 rounded-2xl blur opacity-20"></div>
                <DashboardMockup />
             </div>
          </div>

          {/* Bottom Feature */}
          <div className="bg-brand-900/40 p-8 rounded-2xl border border-white/5 hover:border-brand-500/50 transition-all text-center max-w-3xl mx-auto">
               <h3 className="text-xl font-bold text-white mb-4">Візуальний облік</h3>
               <p className="text-slate-400">
                 Ми замінили нудні таблиці на візуальні картки з фото авто клієнта. 
                 Процес обслуговування стає інтуїтивно зрозумілим.
               </p>
          </div>
        </div>
      </section>

      {/* Block 3: Problem/Solution (Comparison) */}
      <section className="py-24 bg-brand-darker border-y border-white/5">
        <div className="max-w-6xl mx-auto px-4">
           <h2 className="text-3xl md:text-4xl font-bold text-white text-center mb-12">
             Ми створили MECHorbit, щоб дати відповіді на ці питання
           </h2>
           
           <div className="grid gap-6">
              {/* Row 1 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-0 bg-brand-900/20 rounded-2xl overflow-hidden border border-brand-800">
                 <div className="p-8 bg-red-950/20 border-b md:border-b-0 md:border-r border-brand-800">
                    <div className="flex gap-3 text-red-300 font-semibold mb-2 items-start">
                       <XCircle className="shrink-0" />
                       "Загублені" клієнти
                    </div>
                    <p className="text-slate-400 text-sm pl-9">
                       Авто заїхало на територію, але "загубилось" і не потрапило в систему.
                    </p>
                 </div>
                 <div className="p-8 bg-brand-900/10">
                    <div className="flex gap-3 text-green-400 font-bold mb-2 items-start">
                       <CheckCircle2 className="shrink-0" />
                       Автоматична фіксація
                    </div>
                    <p className="text-slate-300 text-sm pl-9">
                       AI-камера розпізнає номер і автоматично створює картку візиту. Жоден клієнт не буде втрачений.
                    </p>
                 </div>
              </div>

              {/* Row 2 */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-0 bg-brand-900/20 rounded-2xl overflow-hidden border border-brand-800">
                 <div className="p-8 bg-red-950/20 border-b md:border-b-0 md:border-r border-brand-800">
                    <div className="flex gap-3 text-red-300 font-semibold mb-2 items-start">
                       <Clock className="shrink-0" />
                       Непрозорий час роботи
                    </div>
                    <p className="text-slate-400 text-sm pl-9">
                       "Механік був зайнятий 5 годин". А скільки насправді тривала робота?
                    </p>
                 </div>
                 <div className="p-8 bg-brand-900/10">
                    <div className="flex gap-3 text-green-400 font-bold mb-2 items-start">
                       <CheckCircle2 className="shrink-0" />
                       100% контроль часу
                    </div>
                    <p className="text-slate-300 text-sm pl-9">
                       Система фіксує точний час роботи над авто, виключаючи суперечки та необґрунтовані витрати.
                    </p>
                 </div>
              </div>

               {/* Row 3 */}
               <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-0 bg-brand-900/20 rounded-2xl overflow-hidden border border-brand-800">
                 <div className="p-8 bg-red-950/20 border-b md:border-b-0 md:border-r border-brand-800">
                    <div className="flex gap-3 text-red-300 font-semibold mb-2 items-start">
                       <Layers className="shrink-0" />
                       Хаос з інструментами
                    </div>
                    <p className="text-slate-400 text-sm pl-9">
                       Ви використовуєте 5-6 різних програм для обліку, зарплат, планування та спілкування з клієнтами.
                    </p>
                 </div>
                 <div className="p-8 bg-brand-900/10">
                    <div className="flex gap-3 text-green-400 font-bold mb-2 items-start">
                       <CheckCircle2 className="shrink-0" />
                       Єдина екосистема
                    </div>
                    <p className="text-slate-300 text-sm pl-9">
                       MECHorbit замінює весь цей хаос одним безшовним інструментом, доповненим мобільними додатками для кожного співробітника.
                    </p>
                 </div>
              </div>
           </div>
        </div>
      </section>

      {/* Block 4: Traction */}
      <section className="py-24 bg-brand-dark border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
           <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
             <div>
                <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white leading-tight">Ринок відчайдушно потребує цього продукту.</h2>
                <p className="text-lg text-slate-400 mb-8">
                  Ми ще не запустили повноцінну рекламу, але вже отримали 70+ заявок від автосервісів — від невеликих майстерень до національних мереж.
                </p>
                <p className="text-md text-slate-300 mb-8 font-medium">
                   Наші дані підтверджують: 50% з них досі працюють в блокнотах та Excel. MECHorbit — це перша справжня інновація для них за останні 20 років.
                </p>
                <div className="flex items-center gap-4 text-slate-500 text-sm">
                  <div className="flex -space-x-3">
                    <div className="w-10 h-10 rounded-full bg-slate-700 border-2 border-brand-dark flex items-center justify-center text-xs text-white font-bold">A</div>
                    <div className="w-10 h-10 rounded-full bg-slate-600 border-2 border-brand-dark flex items-center justify-center text-xs text-white font-bold">B</div>
                    <div className="w-10 h-10 rounded-full bg-slate-500 border-2 border-brand-dark flex items-center justify-center text-xs text-white font-bold">+68</div>
                  </div>
                  <span>Вже очікують доступу</span>
                </div>
             </div>

             <div className="grid grid-cols-2 gap-6">
                <div className="bg-brand-900 p-8 rounded-2xl text-center border border-white/5">
                   <div className="text-5xl font-bold text-brand-500 mb-2">70+</div>
                   <div className="text-slate-400 text-sm">Заявок на підключення</div>
                </div>
                <div className="bg-brand-900 p-8 rounded-2xl text-center border border-white/5">
                   <div className="text-5xl font-bold text-cyan-400 mb-2">50%</div>
                   <div className="text-slate-400 text-sm">досі працюють в блокнотах та Excel</div>
                </div>
                <div className="col-span-2 bg-gradient-to-r from-brand-900 to-brand-800 p-6 rounded-2xl border border-white/5 flex items-center justify-between">
                   <div className="text-white font-medium">Інновація для ринку</div>
                   <Globe className="text-brand-500 opacity-50" />
                </div>
             </div>
           </div>
        </div>
      </section>

      {/* Block 5: Bonus (Ecosystem) */}
      <section className="py-24 bg-gradient-to-b from-brand-darker to-brand-900 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center mb-16">
            <span className="inline-block py-1 px-3 rounded-full bg-cyan-500/10 text-cyan-400 text-sm font-semibold mb-4 border border-cyan-500/20">
              Приємний бонус
            </span>
            <h2 className="text-3xl md:text-5xl font-bold mb-6 text-white">А ще, ми допомагаємо клієнтам знаходити вас.</h2>
            <p className="text-xl text-slate-400 max-w-3xl mx-auto">
              Сервіси, що працюють на MECHorbit, отримують статус "Партнера" в нашому мобільному додатку для автовласників. 
              Це не реклама. Це рекомендація, заснована на вашій прозорості та ефективності, яка приводить до вас "гарячих" клієнтів з повною історією авто.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-12 left-[16%] right-[16%] h-0.5 bg-gradient-to-r from-brand-800 via-brand-500 to-brand-800 z-0"></div>

            <div className="relative z-10 bg-brand-dark p-6 rounded-xl border border-brand-800 text-center group hover:-translate-y-2 transition-transform duration-300">
              <div className="w-16 h-16 bg-brand-900 rounded-full border-4 border-brand-dark mx-auto mb-6 flex items-center justify-center relative">
                 <Smartphone className="text-brand-400" />
                 <div className="absolute top-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-brand-dark"></div>
              </div>
              <h4 className="font-bold text-lg text-white mb-2">Крок 1</h4>
              <p className="text-slate-400 text-sm">
                Автовласник завантажує наш мобільний додаток, щоб вести цифрову історію свого авто.
              </p>
            </div>

            <div className="relative z-10 bg-brand-dark p-6 rounded-xl border border-brand-800 text-center group hover:-translate-y-2 transition-transform duration-300">
              <div className="w-16 h-16 bg-brand-900 rounded-full border-4 border-brand-dark mx-auto mb-6 flex items-center justify-center">
                 <Map className="text-brand-400" />
              </div>
              <h4 className="font-bold text-lg text-white mb-2">Крок 2</h4>
              <p className="text-slate-400 text-sm">
                Коли настає час обслуговування, він обирає на мапі надійний сервіс — партнера MECHorbit.
              </p>
            </div>

            <div className="relative z-10 bg-brand-dark p-6 rounded-xl border border-brand-800 text-center group hover:-translate-y-2 transition-transform duration-300">
              <div className="w-16 h-16 bg-brand-900 rounded-full border-4 border-brand-dark mx-auto mb-6 flex items-center justify-center">
                 <CheckCircle2 className="text-brand-400" />
              </div>
              <h4 className="font-bold text-lg text-white mb-2">Крок 3</h4>
              <p className="text-slate-400 text-sm">
                Ви отримуєте "гарячого" клієнта з повною історією та готовим чек-листом робіт.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Block 6: Two Paths (Final CTA) */}
      <section className="py-32 relative overflow-hidden bg-brand-darker">
        {/* Glow effect */}
        <div className="absolute inset-0 bg-brand-600/5"></div>
        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-brand-500/10 blur-[100px] rounded-full pointer-events-none"></div>

        <div className="max-w-6xl mx-auto px-4 relative z-10">
          <div className="text-center mb-16">
             <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Оберіть ваш шлях до ефективності
             </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-16">
             {/* Path 1 */}
             <div className="bg-gradient-to-br from-brand-900/80 to-brand-darker border border-brand-500/50 rounded-3xl p-8 lg:p-12 relative overflow-hidden group hover:border-brand-500 transition-colors">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                   <Wrench size={120} />
                </div>
                <span className="text-brand-400 font-bold tracking-widest uppercase text-sm mb-4 block">Шлях 1</span>
                <h3 className="text-3xl font-bold text-white mb-4">Повний контроль</h3>
                <p className="text-slate-400 mb-8 min-h-[60px]">
                   Для тих, хто готовий до повноцінного управління бізнесом. Отримайте доступ до повноцінної операційної системи MECHorbit: AI-камери, CRM, аналітика та потік клієнтів.
                </p>
                <ul className="space-y-3 mb-8 text-sm text-slate-300">
                   <li className="flex gap-2 items-center"><CheckCircle2 size={16} className="text-brand-500"/> Повна автоматизація процесів</li>
                   <li className="flex gap-2 items-center"><CheckCircle2 size={16} className="text-brand-500"/> Контроль ефективності (AI)</li>
                   <li className="flex gap-2 items-center"><CheckCircle2 size={16} className="text-brand-500"/> Мобільний додаток для механіків</li>
                </ul>
                <Button size="lg" fullWidth onClick={openDemo} className="shadow-lg shadow-brand-500/20">
                   🚀 Запросити персональне демо
                </Button>
             </div>

             {/* Path 2 */}
             <div className="bg-slate-900/50 border border-slate-700 rounded-3xl p-8 lg:p-12 relative overflow-hidden group hover:border-white/30 transition-colors">
                 <div className="absolute top-0 right-0 p-4 opacity-5">
                   <Search size={120} />
                </div>
                <span className="text-slate-400 font-bold tracking-widest uppercase text-sm mb-4 block">Шлях 2</span>
                <h3 className="text-3xl font-bold text-white mb-4">Стати видимим (Безкоштовно)</h3>
                <p className="text-slate-400 mb-8 min-h-[60px]">
                   Для тих, хто хоче почати отримувати клієнтів вже сьогодні, без складних налаштувань. Знайдіть свій сервіс у нашій базі, оновіть дані та підключіть Telegram-бота, щоб не пропустити жодної заявки.
                </p>
                <ul className="space-y-3 mb-8 text-sm text-slate-300">
                   <li className="flex gap-2 items-center"><CheckCircle2 size={16} className="text-slate-500"/> Безкоштовна верифікація</li>
                   <li className="flex gap-2 items-center"><CheckCircle2 size={16} className="text-slate-500"/> Статус "Перевірений сервіс"</li>
                   <li className="flex gap-2 items-center"><CheckCircle2 size={16} className="text-slate-500"/> Сповіщення в Telegram</li>
                </ul>
                <Button variant="outline" size="lg" fullWidth onClick={openVerify} className="border-slate-500 text-slate-300 hover:text-white hover:bg-slate-800">
                   🔎 Верифікувати своє СТО
                </Button>
             </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-24 bg-brand-darker relative">
         <div className="max-w-4xl mx-auto px-4">
            <h2 className="text-3xl font-bold text-center text-white mb-12">Питання та відповіді</h2>
            <FAQ />
         </div>
      </section>

      {/* Footer */}
      <footer className="py-12 border-t border-white/5 bg-brand-darker text-sm text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <Wrench size={16} />
            <span className="font-bold text-slate-300">MECHorbit</span>
          </div>
          <div className="flex gap-8">
            <a href="#" className="hover:text-brand-400 transition-colors">Політика конфіденційності</a>
            <a href="#" className="hover:text-brand-400 transition-colors">Умови використання</a>
            <a href="#" className="hover:text-brand-400 transition-colors">Контакти</a>
          </div>
          <div>
            &copy; {new Date().getFullYear()} MECHorbit. All rights reserved.
          </div>
        </div>
      </footer>

      <DemoModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
      <VerifyModal isOpen={isVerifyModalOpen} onClose={() => setIsVerifyModalOpen(false)} />
      
      {/* AI Assistant */}
      <AIChatBot />
    </div>
  );
};

export default App;