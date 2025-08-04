import React from 'react';
import { Calendar, Clock, Users, CheckCircle, ArrowRight, Quote, Target, Lightbulb, TrendingUp, DollarSign, Star, Play, FileText } from 'lucide-react';
import { GetCourseWidget } from './components/GetCourseWidget';
import { AdDesigns } from './components/AdDesigns';

function App() {
  const [isWidgetOpen, setIsWidgetOpen] = React.useState(false);
  const [showAds, setShowAds] = React.useState(false);

  const scrollToPricing = () => {
    const pricingSection = document.getElementById('pricing-section');
    if (pricingSection) {
      pricingSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const openGetCourseWidget = () => {
    setIsWidgetOpen(true);
  };

  const closeGetCourseWidget = () => {
    setIsWidgetOpen(false);
  };

  if (showAds) {
    return (
      <div>
        <div className="fixed top-4 left-4 z-50">
          <button
            onClick={() => setShowAds(false)}
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-lg font-bold"
          >
            ← Înapoi la Landing Page
          </button>
        </div>
        <AdDesigns />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white">
      <GetCourseWidget
        isOpen={isWidgetOpen}
        onClose={closeGetCourseWidget}
        widgetId={1462726}
        accountId={805422}
        baseUrl="https://manifestare.md"
      />
      
      {/* Ad Designs Button */}
      <div className="fixed bottom-4 right-4 z-40">
        <button
          onClick={() => setShowAds(true)}
          className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-lg font-bold shadow-lg"
        >
          Vezi Ads 📸
        </button>
      </div>
      
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-purple-900 via-purple-800 to-pink-700 text-white overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-20 left-10 w-32 h-32 bg-purple-400/20 rounded-full blur-xl"></div>
          <div className="absolute bottom-20 right-10 w-40 h-40 bg-pink-400/20 rounded-full blur-xl"></div>
          <div className="absolute top-1/2 left-1/2 w-60 h-60 bg-orange-400/10 rounded-full blur-2xl transform -translate-x-1/2 -translate-y-1/2"></div>
        </div>
        <div className="relative container mx-auto px-4 py-20 lg:py-28">
          <div className="max-w-5xl mx-auto text-center">
            <div className="mb-8">
              <span className="inline-block bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wide shadow-lg">
                Webinar Gratuit • 12 August • <span className="sm:inline block">Ora 19:00 (București)</span>
              </span>
            </div>
            
            <h1 className="text-5xl md:text-7xl font-black leading-tight mb-8 bg-gradient-to-r from-white via-purple-100 to-pink-100 bg-clip-text text-transparent">
              Social Media s-au schimbat
            </h1>
            
            <p className="text-xl md:text-2xl leading-relaxed mb-12 text-purple-100 max-w-4xl mx-auto font-light">
              Ai nevoie de o nouă abordare ca să rămâi în joc, descoperă metoda "Fabrica de Conținut", singurul sistem de care ai nevoie pentru a-ți transforma prezența online într-o mașinărie de atragere a clienților.
            </p>
            
            {/* Speakers Preview */}
            <div className="flex justify-center items-center gap-12 mb-12">
              <div className="text-center group">
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-4">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center overflow-hidden shadow-2xl group-hover:scale-110 transition-transform duration-300">
                    <img 
                      src="/alina.jpg" 
                      alt="Alina Andriuță" 
                      className="w-full h-full object-cover object-top scale-110"
                    />
                  </div>
                  <div className="absolute -bottom-1 -right-1 sm:-bottom-2 sm:-right-2 w-6 h-6 sm:w-8 sm:h-8 bg-green-500 rounded-full border-2 sm:border-4 border-white flex items-center justify-center">
                    <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                  </div>
                </div>
                <p className="text-sm sm:text-lg font-bold">Alina Andriuță</p>
                <p className="text-xs sm:text-sm text-purple-200">167K+ followers</p>
              </div>
              <div className="text-center group">
                <div className="relative w-20 h-20 sm:w-24 sm:h-24 mx-auto mb-4">
                  <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full flex items-center justify-center overflow-hidden shadow-2xl group-hover:scale-110 transition-transform duration-300">
                    <img 
                      src="/alex.jpg" 
                      alt="Alexei Chișlaru" 
                      className="w-full h-full object-cover object-center"
                    />
                  </div>
                  <div className="absolute -bottom-1 -right-1 sm:-bottom-2 sm:-right-2 w-6 h-6 sm:w-8 sm:h-8 bg-green-500 rounded-full border-2 sm:border-4 border-white flex items-center justify-center">
                    <CheckCircle className="w-3 h-3 sm:w-4 sm:h-4 text-white" />
                  </div>
                </div>
                <p className="text-sm sm:text-lg font-bold">Alexei Chișlaru</p>
                <p className="text-xs sm:text-sm text-purple-200">5M€+ în vânzări</p>
              </div>
            </div>
            
            <button 
              onClick={scrollToPricing}
              className="bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 hover:from-yellow-500 hover:via-orange-600 hover:to-pink-600 text-white px-6 sm:px-12 py-4 sm:py-5 rounded-2xl text-lg sm:text-2xl font-black transition-all duration-300 transform hover:scale-105 shadow-2xl hover:shadow-3xl uppercase tracking-wide"
            >
              Rezervă-mi Locul Acum
            </button>
          </div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-black mb-6 text-gray-900">
                Recunoști Scenariul?
              </h2>
              <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
            </div>
            
            <div className="bg-white rounded-3xl p-10 shadow-2xl mb-12 border border-gray-100">
              <div className="text-center mb-8">
                <div className="w-20 h-20 bg-gradient-to-br from-red-100 to-orange-100 rounded-full mx-auto flex items-center justify-center mb-6">
                  <Quote className="w-10 h-10 text-red-500" />
                </div>
                <h3 className="text-3xl font-bold mb-6 text-gray-900">
                  Te simți ca și cum ai striga într-un deșert digital?
                </h3>
              </div>
              
              <div className="space-y-6 text-lg text-gray-700 leading-relaxed">
                <p className="text-center">
                  Postezi. Editezi. Scrii descrieri. Cauți hashtag-uri. Investești ore întregi, zi de zi. La început, lucrurile păreau să meargă. Engagement-ul creștea, comunitatea se forma.
                </p>
                
                <div className="text-center py-8">
                  <p className="text-3xl font-black text-red-500 mb-4">
                    Și apoi, brusc... liniște.
                  </p>
                </div>
                
                <p className="text-center">
                  Reach-ul tău a scăzut dramatic, story-urile sunt văzute de o mână de oameni, iar postările la care ai muncit zile întregi abia adună câteva like-uri. Simți că ești mereu cu un pas în urmă, încercând să ghicești ce vrea algoritmul, epuizat și frustrat că munca ta nu mai aduce rezultate.
                </p>
              </div>
            </div>
            
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 border-l-8 border-purple-500 p-8 rounded-r-2xl shadow-lg">
              <Quote className="w-12 h-12 text-purple-500 mb-6" />
              <p className="text-xl italic text-purple-900 leading-relaxed mb-6">
                Ai senzația că ai construit un castel de nisip, iar acum valul algoritmului l-a dărâmat. Nu e vina ta. Regulile jocului s-au schimbat, dar nimeni nu ți-a dat noul manual de instrucțiuni.
              </p>
              <p className="text-2xl font-black text-purple-900">
                Până acum.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <div className="inline-block bg-gradient-to-r from-purple-100 to-pink-100 px-8 py-3 rounded-full mb-6">
                <span className="text-purple-800 font-bold text-lg">Soluția Ta</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-black mb-8 text-gray-900">
                Webinarul Gratuit<br />
                <span className="bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                  „Fabrica de Conținut"
                </span>
              </h2>
              <div className="w-32 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full mb-8"></div>
              <p className="text-xl text-gray-700 leading-relaxed max-w-4xl mx-auto">
                Uită de "trucuri" valabile o săptămână și de sfaturi generice. Pe <span className="font-bold text-purple-600">12 August</span>, îți predăm cheile de la „Fabrica de Conținut" – un sistem complet de gândire și execuție care te face imun la schimbările algoritmilor.
              </p>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-12 mb-16">
              <div className="bg-gradient-to-br from-red-50 to-red-100 border-2 border-red-200 rounded-2xl p-8 transform hover:scale-105 transition-all duration-300">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-red-500 rounded-full mx-auto flex items-center justify-center mb-4">
                    <span className="text-3xl font-bold text-white">✗</span>
                  </div>
                  <h3 className="text-2xl font-bold text-red-800 mb-4">Ce NU Este Acest Webinar</h3>
                </div>
                <p className="text-red-700 text-lg leading-relaxed text-center">
                  Nu este despre cum să <em>păcălești</em> algoritmul cu trucuri temporare.
                </p>
              </div>
              
              <div className="bg-gradient-to-br from-green-50 to-green-100 border-2 border-green-200 rounded-2xl p-8 transform hover:scale-105 transition-all duration-300">
                <div className="text-center mb-6">
                  <div className="w-16 h-16 bg-green-500 rounded-full mx-auto flex items-center justify-center mb-4">
                    <CheckCircle className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-green-800 mb-4">Ce ESTE Acest Webinar</h3>
                </div>
                <p className="text-green-700 text-lg leading-relaxed text-center">
                  Este despre cum să construiești un brand și un conținut atât de valoros, relevant și bine structurat, încât algoritmii vor lucra <em>pentru tine</em>, nu împotriva ta.
                </p>
              </div>
            </div>
            
            <div className="text-center bg-gradient-to-r from-purple-50 via-pink-50 to-orange-50 rounded-3xl p-10 shadow-lg">
              <p className="text-2xl text-gray-800 leading-relaxed">
                Vom demonta mitul <span className="line-through text-red-500 font-bold">"creatorului epuizat"</span> și îl vom înlocui cu cel al <span className="font-black text-purple-600 text-3xl">"arhitectului de conținut"</span> – strategic, eficient și mereu relevant.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* What You'll Learn Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-black mb-8 text-gray-900">
                Ce Vei Învăța Concret în Acest Webinar Intensiv:
              </h2>
              <div className="w-32 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full mb-8"></div>
              <p className="text-xl text-gray-700 max-w-3xl mx-auto">
                Vei pleca cu un plan de acțiune clar, nu doar cu inspirație. Iată ce vei descoperi:
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                <div className="bg-gradient-to-br from-purple-100 to-purple-200 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <TrendingUp className="w-8 h-8 text-purple-600" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-gray-900">Decodarea Noului ADN al Algoritmilor</h3>
                <p className="text-gray-700 leading-relaxed">
                  Ce favorizează <em>acum</em> Instagram, TikTok și Facebook și cum să te adaptezi <em>înainte</em> ca reach-ul tău să moară.
                </p>
              </div>
              
              <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                <div className="bg-gradient-to-br from-pink-100 to-pink-200 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Target className="w-8 h-8 text-pink-600" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-gray-900">Metoda „Trendwatching Inteligent"</h3>
                <p className="text-gray-700 leading-relaxed">
                  Cum să identifici și să adaptezi trendurile la nișa ta în mai puțin de 15 minute pe zi pentru a crea conținut cu potențial viral, fără să-ți pierzi autenticitatea.
                </p>
              </div>
              
              <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                <div className="bg-gradient-to-br from-orange-100 to-orange-200 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <Lightbulb className="w-8 h-8 text-orange-600" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-gray-900">Sistemul Pilonilor de Conținut</h3>
                <p className="text-gray-700 leading-relaxed">
                  Cum să construiești o structură de conținut care generează idei la nesfârșit, te poziționează ca expert și atrage clienții potriviți.
                </p>
              </div>
              
              <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100">
                <div className="bg-gradient-to-br from-green-100 to-green-200 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <DollarSign className="w-8 h-8 text-green-600" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-gray-900">De la Conținut la Conversie</h3>
                <p className="text-gray-700 leading-relaxed">
                  Strategia exactă pentru a transforma urmăritorii în clienți plătitori, chiar dacă nu ai zeci de mii de followers.
                </p>
              </div>
              
              <div className="group bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100 md:col-span-2 lg:col-span-1">
                <div className="bg-gradient-to-br from-blue-100 to-blue-200 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <ArrowRight className="w-8 h-8 text-blue-600" />
                </div>
                <h3 className="text-xl font-bold mb-4 text-gray-900">Principiul „Zero Waste Content"</h3>
                <p className="text-gray-700 leading-relaxed">
                  Cum să refolosești o singură idee de conținut pentru a crea din ea 5-10 unități adiționale. Economisești 80% din timp și-ți maximizezi impactul.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Speakers Section */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-black mb-8 text-gray-900">
                Cine Sunt Mentorii Tăi în Această Transformare?
              </h2>
              <div className="w-32 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full mb-8"></div>
              <p className="text-xl text-gray-700 max-w-4xl mx-auto">
                Vei învăța direct de la doi experți care nu doar vorbesc despre succes, ci îl construiesc zilnic. Ei aduc la masă strategii testate pe milioane de euro și sute de mii de urmăritori.
              </p>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-12">
              <div className="bg-gradient-to-br from-pink-50 via-purple-50 to-pink-100 rounded-3xl p-10 shadow-2xl border border-pink-200 transform hover:scale-105 transition-all duration-300">
                <div className="text-center mb-8">
                  <div className="relative w-32 h-32 mx-auto mb-6">
                    <div className="w-32 h-32 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full flex items-center justify-center overflow-hidden shadow-2xl">
                      <img 
                        src="/alina.jpg" 
                        alt="Alina Andriuță" 
                        className="w-full h-full object-cover object-top scale-110"
                      />
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-green-500 rounded-full border-4 border-white flex items-center justify-center">
                      <CheckCircle className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <h3 className="text-3xl font-black text-gray-900 mb-2">Alina Andriuță</h3>
                  <p className="text-lg font-bold text-purple-600 mb-4">Expert #1 în Monetizarea Expertizei</p>
                  <div className="flex justify-center gap-4 mb-6">
                    <span className="bg-pink-200 text-pink-800 px-4 py-2 rounded-full text-sm font-bold">167K+ followers</span>
                    <span className="bg-green-200 text-green-800 px-4 py-2 rounded-full text-sm font-bold">500K€ vânzări</span>
                  </div>
                </div>
                
                <div className="space-y-6 text-gray-700">
                  <p className="font-bold text-purple-800 text-lg">Forța Creativă și Magia Monetizării</p>
                  <p className="leading-relaxed">
                    Cu <span className="font-bold">167.000+ urmăritori</span> pe Instagram și <span className="font-bold text-green-600">500.000€ în vânzări</span> din produse educaționale, Alina este dovada vie că autenticitatea vinde.
                  </p>
                  <p className="leading-relaxed">
                    Ea nu îți va preda teorii, ci îți va arăta cum a construit o comunitate vibrantă și cum transformă atenția în venit, cu o abordare directă și fără filtre.
                  </p>
                  <p className="font-bold text-purple-800 text-lg">
                    De la ea vei învăța arta de a crea conținut care conectează la nivel uman și convinge.
                  </p>
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-blue-50 via-cyan-50 to-blue-100 rounded-3xl p-10 shadow-2xl border border-blue-200 transform hover:scale-105 transition-all duration-300">
                <div className="text-center mb-8">
                  <div className="relative w-32 h-32 mx-auto mb-6">
                    <div className="w-32 h-32 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full flex items-center justify-center overflow-hidden shadow-2xl">
                      <img 
                        src="/alex.jpg" 
                        alt="Alexei Chișlaru" 
                        className="w-full h-full object-cover object-center"
                      />
                    </div>
                    <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-green-500 rounded-full border-4 border-white flex items-center justify-center">
                      <CheckCircle className="w-6 h-6 text-white" />
                    </div>
                  </div>
                  <h3 className="text-3xl font-black text-gray-900 mb-2">Alexei Chișlaru</h3>
                  <p className="text-lg font-bold text-blue-600 mb-4">Expert în Strategie și Sisteme de Business</p>
                  <div className="flex justify-center gap-4 mb-6">
                    <span className="bg-blue-200 text-blue-800 px-4 py-2 rounded-full text-sm font-bold">5 ani experiență</span>
                    <span className="bg-green-200 text-green-800 px-4 py-2 rounded-full text-sm font-bold">5M€+ încasări</span>
                  </div>
                </div>
                
                <div className="space-y-6 text-gray-700">
                  <p className="font-bold text-blue-800 text-lg">Arhitectul de Sisteme și Strategie</p>
                  <p className="leading-relaxed">
                    Cu <span className="font-bold">5 ani în educație online</span> și peste <span className="font-bold text-green-600">5.000.000€ încasări</span> din cursuri, Alexei este omul din spatele sistemelor.
                  </p>
                  <p className="leading-relaxed">
                    El a co-fondat <span className="font-bold">Fitness Mama</span>, o școală online din <span className="font-bold text-yellow-600">top 1% mondial</span>.
                  </p>
                  <p className="font-bold text-blue-800 text-lg">
                    De la el vei învăța cum să gândești strategic, să construiești procese clare și să îți structurezi "fabrica de conținut" pentru eficiență și scalabilitate maximă.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing-section" className="py-20 bg-gradient-to-br from-purple-900 via-purple-800 to-pink-700">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-black mb-8 text-white">
                Alege Experiența Ta
              </h2>
              <div className="w-32 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 mx-auto rounded-full mb-8"></div>
              <p className="text-lg sm:text-xl text-purple-100 max-w-3xl mx-auto px-4">
                Două opțiuni pentru a participa la cel mai important webinar al anului
              </p>
            </div>
            
            <div className="grid lg:grid-cols-2 gap-12 max-w-5xl mx-auto">
              {/* Free Tier */}
              <div className="bg-white rounded-3xl p-10 shadow-2xl border-2 border-gray-200 hover:border-purple-300 transition-all duration-300 transform hover:scale-105">
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-gradient-to-br from-purple-100 to-purple-200 rounded-full mx-auto flex items-center justify-center mb-6">
                    <Users className="w-10 h-10 text-purple-600" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black text-gray-900 mb-4">GRATUIT</h3>
                  <div className="text-4xl sm:text-5xl font-black text-purple-600 mb-4">0€</div>
                  <p className="text-gray-600 text-base sm:text-lg">Perfect pentru a începe</p>
                </div>
                
                <div className="space-y-6 mb-10">
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    </div>
                    <span className="text-gray-700 text-sm sm:text-lg">Participare LIVE la webinar</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    </div>
                    <span className="text-gray-700 text-sm sm:text-lg">Sesiune Q&A în timp real</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    </div>
                    <span className="text-gray-700 text-sm sm:text-lg">Acces la chat-ul comunității</span>
                  </div>
                </div>
                
                <button 
                  onClick={openGetCourseWidget}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white py-4 sm:py-5 rounded-2xl font-black text-lg sm:text-xl transition-all duration-300 transform hover:scale-105 shadow-lg"
                >
                  REZERVĂ GRATUIT
                </button>
              </div>

              {/* VIP Tier */}
              <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-3xl p-10 shadow-2xl border-2 border-yellow-300 relative overflow-hidden transform hover:scale-105 transition-all duration-300">
                <div className="absolute top-0 right-0 bg-gradient-to-r from-yellow-400 to-orange-400 text-white px-6 py-3 rounded-bl-2xl font-black text-sm">
                  <Star className="w-4 h-4 inline mr-2" />
                  POPULAR
                </div>
                
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-gradient-to-br from-yellow-200 to-orange-200 rounded-full mx-auto flex items-center justify-center mb-6">
                    <Star className="w-10 h-10 text-orange-600" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-black text-gray-900 mb-4">VIP</h3>
                  <div className="text-4xl sm:text-5xl font-black text-orange-600 mb-4">9€</div>
                  <p className="text-gray-600 text-base sm:text-lg">Experiența completă</p>
                </div>
                
                <div className="space-y-6 mb-10">
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    </div>
                    <span className="text-gray-700 text-sm sm:text-lg">Participare LIVE la webinar</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-orange-100 rounded-full flex items-center justify-center">
                      <Play className="w-5 h-5 text-orange-600" />
                    </div>
                    <span className="text-gray-700 text-sm sm:text-lg font-bold">Acces la înregistrări (valabilitate 6 luni)</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-purple-100 rounded-full flex items-center justify-center">
                      <FileText className="w-5 h-5 text-purple-600" />
                    </div>
                    <span className="text-gray-700 text-sm sm:text-lg font-bold">Ghid exclusiv: "Secrete Stories în 2025"</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
                      <CheckCircle className="w-5 h-5 text-green-600" />
                    </div>
                    <span className="text-gray-700 text-sm sm:text-lg">Prioritate la întrebări în Q&A</span>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center">
                      <Users className="w-5 h-5 text-blue-600" />
                    </div>
                    <span className="text-gray-700 text-sm sm:text-lg">Acces la grupul VIP exclusiv</span>
                  </div>
                </div>
                
                <button 
                  onClick={openGetCourseWidget}
                  className="w-full bg-gradient-to-r from-yellow-400 to-orange-500 hover:from-yellow-500 hover:to-orange-600 text-white py-4 sm:py-5 rounded-2xl font-black text-lg sm:text-xl transition-all duration-300 transform hover:scale-105 shadow-2xl"
                >
                  UPGRADE LA VIP
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Target Audience Section */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="container mx-auto px-4">
          <div className="max-w-5xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl md:text-5xl font-black mb-8 text-gray-900">
                Acest Webinar Este Pentru Tine Dacă...
              </h2>
              <div className="w-32 h-1 bg-gradient-to-r from-purple-500 to-pink-500 mx-auto rounded-full"></div>
            </div>
            
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-white rounded-2xl p-8 shadow-lg border-l-8 border-green-500 transform hover:scale-105 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                  <p className="text-gray-800 text-lg leading-relaxed">
                    Ești creator de conținut, coach sau expert și simți că muncești tot mai mult pentru rezultate tot mai mici.
                  </p>
                </div>
              </div>
              
              <div className="bg-white rounded-2xl p-8 shadow-lg border-l-8 border-green-500 transform hover:scale-105 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                  <p className="text-gray-800 text-lg leading-relaxed">
                    Ești antreprenor și vrei să transformi social media dintr-un consumator de timp într-un motor de creștere pentru afacerea ta.
                  </p>
                </div>
              </div>
              
              <div className="bg-white rounded-2xl p-8 shadow-lg border-l-8 border-green-500 transform hover:scale-105 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                  <p className="text-gray-800 text-lg leading-relaxed">
                    Vrei să lansezi un curs online sau un produs digital, dar te temi că nu vei reuși să atragi audiența potrivită.
                  </p>
                </div>
              </div>
              
              <div className="bg-white rounded-2xl p-8 shadow-lg border-l-8 border-green-500 transform hover:scale-105 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                  <p className="text-gray-800 text-lg leading-relaxed">
                    Ai deja un blog sau o prezență online, dar nu reușești să o monetizezi eficient și te simți blocat.
                  </p>
                </div>
              </div>
              
              <div className="bg-white rounded-2xl p-8 shadow-lg border-l-8 border-green-500 md:col-span-2 transform hover:scale-105 transition-all duration-300">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-6 h-6 text-green-600" />
                  </div>
                  <p className="text-gray-800 text-lg leading-relaxed">
                    Ești la început de drum și vrei să construiești corect de la zero, fără să repeți greșelile care îi costă pe alții luni sau ani de muncă.
                  </p>
                </div>
              </div>
            </div>
            
            <div className="text-center mt-12">
              <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-2xl p-8">
                <p className="text-2xl font-bold text-gray-900">
                  Dacă te-ai regăsit în cel puțin unul din aceste puncte, acest webinar este momentul tău de cotitură.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 bg-gradient-to-br from-purple-900 via-purple-800 to-pink-700 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/20"></div>
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="absolute top-10 left-10 w-40 h-40 bg-purple-400/20 rounded-full blur-2xl"></div>
          <div className="absolute bottom-10 right-10 w-60 h-60 bg-pink-400/20 rounded-full blur-2xl"></div>
          <div className="absolute top-1/2 left-1/2 w-80 h-80 bg-orange-400/10 rounded-full blur-3xl transform -translate-x-1/2 -translate-y-1/2"></div>
        </div>
        
        <div className="relative container mx-auto px-4">
          <div className="max-w-5xl mx-auto text-center">
            <h2 className="text-4xl md:text-5xl font-black mb-12">
              Timpul Tău Este Prețios. Nu Îl Mai Irosi Pe Strategii Care Nu Funcționează.
            </h2>
            
            <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-10 mb-12 border border-white/20">
              <p className="text-2xl mb-6">
                Data este stabilită: <span className="font-black text-yellow-300 text-3xl">12 August</span>.
              </p>
              <p className="text-xl text-purple-100 leading-relaxed mb-8">
                Aceasta este șansa ta de a primi un sistem complet, validat în tranșeele marketingului digital, de la doi oameni care au generat rezultate pe care alții doar le visează.
              </p>
              <div className="grid md:grid-cols-3 gap-6 text-purple-100">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-lg">Locurile sunt limitate pentru a asigura o experiență de calitate</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-lg">Vei putea pune întrebări și primi răspunsuri personalizate</p>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
                    <CheckCircle className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-lg">Nu lăsa viitorul conținutului tău la voia întâmplării</p>
                </div>
              </div>
            </div>
            
            <p className="text-2xl mb-12 text-yellow-200 font-light">
              O investiție de 2 ore care îți poate salva sute de ore de muncă irosită și mii de euro pierduți în campanii ineficiente.
            </p>
            
            <div className="bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 rounded-3xl p-12 mb-12 shadow-2xl">
              <h3 className="text-2xl sm:text-4xl md:text-5xl font-black mb-6">
                VREAU SĂ-MI CONSTRUIESC<br />FABRICA DE CONȚINUT!
              </h3>
              <p className="text-lg sm:text-2xl mb-8 text-yellow-100">
                Asigură-ți locul gratuit la cel mai important webinar al anului despre crearea de conținut.
              </p>
              <button 
                onClick={openGetCourseWidget}
                className="bg-white text-orange-500 px-6 sm:px-12 py-4 sm:py-6 rounded-2xl text-lg sm:text-2xl font-black transition-all duration-300 transform hover:scale-110 shadow-2xl hover:shadow-3xl uppercase tracking-wide"
              >
                Rezervă-mi Locul Acum
              </button>
            </div>
            
            <p className="text-sm sm:text-lg text-purple-200">
              * Webinarul este complet gratuit. Nu sunt costuri ascunse.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default App;