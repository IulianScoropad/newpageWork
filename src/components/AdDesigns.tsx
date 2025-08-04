import React from 'react';
import { Calendar, Clock, Users, Star, TrendingUp, Target, Lightbulb, CheckCircle, ArrowRight } from 'lucide-react';

export const AdDesigns: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-100 p-4 md:p-8">
      <div className="max-w-4xl mx-auto space-y-8 md:space-y-12">
        <h1 className="text-4xl font-black text-center mb-12 text-gray-900">
          5 Ad Designs pentru Webinarul "Fabrica de Conținut" - Format 1:1
        </h1>
        
        {/* Ad Design 1 - Problem Focused */}
        <div className="bg-white rounded-lg shadow-2xl overflow-hidden mx-auto" style={{ width: '500px', height: '500px' }}>
          <div className="bg-gradient-to-br from-red-500 via-red-600 to-red-700 text-white relative overflow-hidden w-full h-full flex items-center justify-center">
            <div className="absolute top-0 left-0 w-full h-full opacity-20">
              <div className="absolute top-10 left-10 w-32 h-32 bg-white rounded-full blur-xl"></div>
              <div className="absolute bottom-10 right-10 w-40 h-40 bg-yellow-300 rounded-full blur-xl"></div>
            </div>
            <div className="relative z-10 w-full p-8 text-center">
              <h2 className="text-4xl font-black mb-6 leading-tight">
                REACH-UL TĂU<br />
                <span className="text-yellow-300">A MURIT?</span>
              </h2>
              <p className="text-lg mb-6 text-red-100 leading-relaxed">
                Postezi zilnic dar nimeni nu-ți vede conținutul? Algoritmii s-au schimbat și tu ai rămas în urmă.
              </p>
              <div className="bg-yellow-400 text-red-800 px-6 py-3 rounded-full inline-block font-black text-sm mb-4">
                WEBINAR GRATUIT<br />12 AUGUST • 19:00
              </div>
              <p className="text-xl font-bold">
                Descoperă metoda<br />"FABRICA DE CONȚINUT"
              </p>
            </div>
          </div>
        </div>

        {/* Ad Design 2 - Solution Focused */}
        <div className="bg-white rounded-lg shadow-2xl overflow-hidden mx-auto" style={{ width: '500px', height: '500px' }}>
          <div className="bg-gradient-to-br from-purple-600 via-purple-700 to-pink-600 text-white relative overflow-hidden w-full h-full flex items-center justify-center">
            <div className="absolute top-0 left-0 w-full h-full opacity-10">
              <div className="absolute top-20 left-20 w-60 h-60 bg-orange-400 rounded-full blur-2xl"></div>
              <div className="absolute bottom-20 right-20 w-80 h-80 bg-pink-400 rounded-full blur-3xl"></div>
            </div>
            <div className="relative z-10 w-full p-8 text-center">
              <div className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white px-4 py-2 rounded-full inline-block font-bold mb-6 text-sm">
                SOLUȚIA EXISTĂ!
              </div>
              <h2 className="text-3xl font-black mb-6 leading-tight">
                TRANSFORMĂ-ȚI<br />
                CONȚINUTUL ÎN<br />
                <span className="text-yellow-300">MAȘINĂRIE<br />DE VÂNZĂRI</span>
              </h2>
              <p className="text-base mb-6 text-purple-100 leading-relaxed">
                Sistemul "Fabrica de Conținut" - singurul de care ai nevoie pentru a atrage clienți prin social media
              </p>
              <div className="bg-white text-purple-700 px-6 py-3 rounded-full inline-block font-black text-sm">
                12 AUGUST • 19:00<br />GRATUIT
              </div>
            </div>
          </div>
        </div>

        {/* Ad Design 3 - Speakers Focused */}
        <div className="bg-white rounded-lg shadow-2xl overflow-hidden mx-auto" style={{ width: '500px', height: '500px' }}>
          <div className="bg-gradient-to-br from-blue-600 via-cyan-600 to-teal-600 text-white relative overflow-hidden w-full h-full flex flex-col items-center justify-center p-8">
            <div className="text-center mb-6">
              <div className="bg-yellow-400 text-blue-800 px-4 py-2 rounded-full inline-block font-bold text-xs mb-4">
                EXPERȚI CU REZULTATE REALE
              </div>
              <h2 className="text-3xl font-black mb-6 leading-tight">
                ÎNVAȚĂ DE LA<br />
                <span className="text-yellow-300">CAMPIONII</span><br />
                SOCIAL MEDIA
              </h2>
            </div>
            
            <div className="grid grid-cols-2 gap-6 mb-6">
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-pink-400 to-purple-500 rounded-full mx-auto mb-3 flex items-center justify-center text-2xl font-bold">
                  A
                </div>
                <p className="font-bold text-sm">Alina Andriuță</p>
                <p className="text-xs text-cyan-200">167K+ followers</p>
              </div>
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-400 to-cyan-500 rounded-full mx-auto mb-3 flex items-center justify-center text-2xl font-bold">
                  A
                </div>
                <p className="font-bold text-sm">Alexei Chișlaru</p>
                <p className="text-xs text-cyan-200">5M€+ vânzări</p>
              </div>
            </div>
            
            <div className="bg-white text-blue-700 px-6 py-3 rounded-full font-black text-sm text-center">
              WEBINAR GRATUIT<br />12 AUGUST • 19:00
            </div>
          </div>
        </div>

        {/* Ad Design 4 - Urgency Focused */}
        <div className="bg-white rounded-lg shadow-2xl overflow-hidden mx-auto" style={{ width: '500px', height: '500px' }}>
          <div className="bg-gradient-to-br from-orange-500 via-red-500 to-pink-500 text-white relative overflow-hidden w-full h-full flex items-center justify-center">
            <div className="absolute top-0 left-0 w-full h-full opacity-20">
              <div className="absolute top-0 right-0 w-full h-full bg-gradient-to-bl from-yellow-400 to-transparent"></div>
            </div>
            <div className="relative z-10 w-full p-8 text-center">
              <div className="bg-yellow-400 text-red-800 px-6 py-3 rounded-full inline-block font-black text-lg mb-6 animate-pulse">
                ⏰ DOAR 3 ZILE<br />RĂMASE!
              </div>
              <h2 className="text-4xl font-black mb-6 leading-tight">
                NU RATA<br />
                <span className="text-yellow-300">WEBINARUL</span><br />
                ANULUI!
              </h2>
              <p className="text-base mb-6 text-orange-100 leading-relaxed">
                Ultimele locuri pentru cel mai important eveniment despre crearea de conținut din 2024
              </p>
              <div className="space-y-3">
                <div className="text-2xl font-black text-yellow-300">
                  12 AUGUST • 19:00
                </div>
                <div className="bg-white text-red-600 px-6 py-3 rounded-full inline-block font-black text-sm">
                  REZERVĂ GRATUIT<br />ACUM!
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Ad Design 5 - Benefits Focused */}
        <div className="bg-white rounded-lg shadow-2xl overflow-hidden mx-auto" style={{ width: '500px', height: '500px' }}>
          <div className="bg-gradient-to-br from-green-600 via-teal-600 to-blue-600 text-white relative overflow-hidden w-full h-full flex flex-col items-center justify-center p-8">
            <div className="text-center mb-6">
              <div className="bg-yellow-400 text-green-800 px-4 py-2 rounded-full inline-block font-bold text-xs mb-4">
                REZULTATE GARANTATE
              </div>
              <h2 className="text-2xl font-black mb-6 leading-tight">
                ÎN 2 ORE VEI ÎNVĂȚA<br />
                CE ALȚII DESCOPERĂ<br />
                <span className="text-yellow-300">ÎN 2 ANI</span>
              </h2>
            </div>
            
            <div className="space-y-3 mb-6 w-full">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-green-800" />
                </div>
                <span className="text-sm">Decodarea algoritmilor 2024</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
                  <Target className="w-5 h-5 text-green-800" />
                </div>
                <span className="text-sm">Sistemul pilonilor de conținut</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-yellow-400 rounded-full flex items-center justify-center">
                  <Lightbulb className="w-5 h-5 text-green-800" />
                </div>
                <span className="text-sm">De la conținut la conversie</span>
              </div>
            </div>
            
            <div className="bg-white text-green-700 px-6 py-3 rounded-full font-black text-sm text-center">
              GRATUIT<br />12 AUGUST • 19:00
            </div>
          </div>
        </div>

        <div className="text-center py-8">
          <p className="text-gray-600 text-lg">
            💡 <strong>Perfect pentru Instagram și Facebook!</strong><br />
            Fiecare design este optimizat pentru format 1:1 (500x500px)<br />
            Fă screenshot pentru a folosi ca imagine publicitară!
          </p>
        </div>
      </div>
    </div>
  );
};