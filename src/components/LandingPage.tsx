import React from 'react';
import { Button } from './ui/Button';
import { ArrowRight, Calendar, MapPin, Users } from 'lucide-react';
import posterImage from '../../images/SOB-NG2026-AG.jpg';
import logo from '../../images/sob1.png';

interface LandingPageProps {
  onStart: () => void;
  lang: string;
  setLang: (lang: 'NL' | 'FR' | 'EN') => void;
}

const landingTranslations: Record<string, any> = {
  NL: {
    home: 'HOME',
    work: 'ONS WERK',
    join: 'DOE MEE',
    support: 'STEUN ONS',
    ourEvents: 'Onze Evenementen',
    title: 'NATIONALE SPELEN 2026',
    subtitle: 'Het hoogtepunt van het jaar voor duizenden atleten. Sport, passie en inclusie in de Hoge Venen.',
    registerBtn: 'Registreer Nu voor 2026',
    dateLabel: 'Datum',
    dateValue: '13 - 16 mei 2026',
    dateSub: 'Hemelvaartweekend',
    locationLabel: 'Locatie',
    locationValue: 'Hoge Venen',
    locationSub: 'België',
    participantsLabel: 'Deelnemers',
    participantsValue: '3.500+ Atleten',
    participantsSub: '1.200 Coaches & 2.000 Vrijwilligers',
    aboutTitle: 'Nationale Zomerspelen',
    aboutP1: 'Elk jaar organiseert Special Olympics Belgium de Nationale Spelen tijdens het Hemelvaartweekend. Meer dan 3.500 atleten, begeleid door 1.200 coaches, nemen deel aan de Spelen in een twintigtal sportdisciplines.',
    aboutP2: 'Niet minder dan 2.000 vrijwilligers per dag omkaderen onze atleten tijdens de Spelen waardoor het voor hen een onvergetelijk moment wordt.',
    nextGames: 'De volgende Nationale Spelen vinden plaats in de Hoge Venen van 13 tot 16 mei 2026.',
    moreInfo: 'Meer Info',
    malmoTitle: 'Malmö 2026',
    malmoDesc: 'Officiële uitnodiging en informatie',
    rulesTitle: 'Sportreglementen',
    rulesDesc: 'Bekijk de reglementen per discipline',
    reliveTitle: 'Herbeleef 2025',
    reliveDesc: 'Foto\'s en verhalen van vorig jaar',
    contact: 'Contact',
    address1: 'Special Olympics Belgium VZW',
    address2: 'Van der Meerschenlaan, 1150 Brussel',
    quickLinks: 'Snel naar',
    news: 'Nieuws',
    calendar: 'Kalender',
    athletes: 'Atleten',
    volunteers: 'Vrijwilligers',
    ready: 'Klaar om deel te nemen?',
    readyDesc: 'Schrijf jouw club vandaag nog in voor de Nationale Spelen 2026.',
    startReg: 'Start Registratie'
  },
  FR: {
    home: 'ACCUEIL',
    work: 'NOTRE TRAVAIL',
    join: 'PARTICIPEZ',
    support: 'SOUTENEZ-NOUS',
    ourEvents: 'Nos Événements',
    title: 'JEUX NATIONAUX 2026',
    subtitle: 'Le moment fort de l\'année pour des milliers d\'athlètes. Sport, passion et inclusion dans les Hautes Fagnes.',
    registerBtn: 'Inscrivez-vous pour 2026',
    dateLabel: 'Date',
    dateValue: '13 - 16 mai 2026',
    dateSub: 'Week-end de l\'Ascension',
    locationLabel: 'Lieu',
    locationValue: 'Hautes Fagnes',
    locationSub: 'Belgique',
    participantsLabel: 'Participants',
    participantsValue: '3.500+ Athlètes',
    participantsSub: '1.200 Coachs & 2.000 Bénévoles',
    aboutTitle: 'Jeux Nationaux d\'Été',
    aboutP1: 'Chaque année, Special Olympics Belgium organise les Jeux Nationaux pendant le week-end de l\'Ascension. Plus de 3.500 athlètes, accompagnés de 1.200 coachs, participent aux Jeux dans une vingtaine de disciplines sportives.',
    aboutP2: 'Pas moins de 2.000 bénévoles par jour encadrent nos athlètes pendant les Jeux, ce qui en fait un moment inoubliable pour eux.',
    nextGames: 'Les prochains Jeux Nationaux auront lieu dans les Hautes Fagnes du 13 au 16 mai 2026.',
    moreInfo: 'Plus d\'infos',
    malmoTitle: 'Malmö 2026',
    malmoDesc: 'Invitation officielle et informations',
    rulesTitle: 'Règlements sportifs',
    rulesDesc: 'Consultez les règlements par discipline',
    reliveTitle: 'Revivez 2025',
    reliveDesc: 'Photos et histoires de l\'année dernière',
    contact: 'Contact',
    address1: 'Special Olympics Belgium ASBL',
    address2: 'Avenue Van der Meerschen, 1150 Bruxelles',
    quickLinks: 'Accès rapide',
    news: 'Actualités',
    calendar: 'Calendrier',
    athletes: 'Athlètes',
    volunteers: 'Bénévoles',
    ready: 'Prêt à participer ?',
    readyDesc: 'Inscrivez votre club dès aujourd\'hui pour les Jeux Nationaux 2026.',
    startReg: 'Commencer l\'inscription'
  },
  EN: {
    home: 'HOME',
    work: 'OUR WORK',
    join: 'GET INVOLVED',
    support: 'SUPPORT US',
    ourEvents: 'Our Events',
    title: 'NATIONAL GAMES 2026',
    subtitle: 'The highlight of the year for thousands of athletes. Sport, passion, and inclusion in the High Fens.',
    registerBtn: 'Register Now for 2026',
    dateLabel: 'Date',
    dateValue: 'May 13 - 16, 2026',
    dateSub: 'Ascension Weekend',
    locationLabel: 'Location',
    locationValue: 'High Fens',
    locationSub: 'Belgium',
    participantsLabel: 'Participants',
    participantsValue: '3,500+ Athletes',
    participantsSub: '1,200 Coaches & 2,000 Volunteers',
    aboutTitle: 'National Summer Games',
    aboutP1: 'Every year, Special Olympics Belgium organizes the National Games during Ascension weekend. More than 3,500 athletes, accompanied by 1,200 coaches, participate in the Games in about twenty sports disciplines.',
    aboutP2: 'No less than 2,000 volunteers per day support our athletes during the Games, making it an unforgettable moment for them.',
    nextGames: 'The next National Games will take place in the High Fens from May 13 to 16, 2026.',
    moreInfo: 'More Info',
    malmoTitle: 'Malmö 2026',
    malmoDesc: 'Official invitation and information',
    rulesTitle: 'Sports Regulations',
    rulesDesc: 'View regulations per discipline',
    reliveTitle: 'Relive 2025',
    reliveDesc: 'Photos and stories from last year',
    contact: 'Contact',
    address1: 'Special Olympics Belgium NPO',
    address2: 'Van der Meerschenlaan, 1150 Brussels',
    quickLinks: 'Quick Links',
    news: 'News',
    calendar: 'Calendar',
    athletes: 'Athletes',
    volunteers: 'Volunteers',
    ready: 'Ready to participate?',
    readyDesc: 'Register your club today for the National Games 2026.',
    startReg: 'Start Registration'
  }
};

export const LandingPage: React.FC<LandingPageProps> = ({ onStart, lang, setLang }) => {
  const t = landingTranslations[lang] || landingTranslations['EN'];

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation Bar */}
      <nav className="bg-white text-gray-800 p-4 shadow-sm border-b border-gray-100">
        <div className="container mx-auto flex justify-between items-center">
          <img src={logo} alt="Special Olympics Belgium" className="h-24 w-auto" />
          <div className="flex items-center gap-6">
            <div className="hidden md:flex space-x-6 text-sm font-bold uppercase tracking-wide">
                <a href="#" className="hover:text-red-600 transition-colors">{t.home}</a>
                <a href="#" className="hover:text-red-600 transition-colors">{t.work}</a>
                <a href="#" className="hover:text-red-600 transition-colors">{t.join}</a>
                <a href="#" className="hover:text-red-600 transition-colors">{t.support}</a>
            </div>
            {/* Language Switcher */}
            <div className="flex bg-gray-100 rounded p-1">
                {(['NL', 'FR', 'EN'] as const).map((l) => (
                    <button 
                        key={l}
                        onClick={() => setLang(l)} 
                        className={`px-2 py-1 text-xs font-bold rounded transition-all ${
                            lang === l 
                            ? 'bg-red-600 text-white shadow-sm' 
                            : 'text-gray-500 hover:text-gray-900'
                        }`}
                    >
                        {l}
                    </button>
                ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <header className="relative bg-red-700 text-white py-20 px-4">
        <div className="absolute inset-0 overflow-hidden opacity-20">
            {/* Abstract background pattern could go here */}
            <div className="absolute -right-20 -top-20 w-96 h-96 rounded-full bg-red-500 blur-3xl"></div>
            <div className="absolute -left-20 bottom-0 w-72 h-72 rounded-full bg-red-800 blur-3xl"></div>
        </div>
        
        <div className="container mx-auto relative z-10 max-w-5xl">
          <div className="uppercase tracking-widest font-bold text-red-200 mb-4">{t.ourEvents}</div>
          <h1 className="text-5xl md:text-7xl font-black mb-6 leading-tight whitespace-pre-line">
            {t.title}
          </h1>
          <p className="text-xl md:text-2xl max-w-2xl mb-10 font-light">
            {t.subtitle}
          </p>
          
          <Button 
            onClick={onStart} 
            className="bg-white text-red-700 hover:bg-red-50 text-lg px-8 py-6 rounded-full font-bold shadow-lg transition-transform hover:scale-105 flex items-center gap-2"
          >
            {t.registerBtn} <ArrowRight className="w-5 h-5" />
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto py-16 px-4 max-w-5xl">
        
        {/* Info Cards */}
        <div className="grid md:grid-cols-3 gap-8 mb-16 -mt-24 relative z-20">
          <div className="bg-white p-8 rounded-xl shadow-xl border-t-4 border-red-600 flex flex-col items-center text-center">
            <Calendar className="w-10 h-10 text-red-600 mb-4" />
            <h3 className="text-xl font-bold mb-2">{t.dateLabel}</h3>
            <p className="text-gray-600">{t.dateValue}</p>
            <p className="text-sm text-gray-400 mt-1">{t.dateSub}</p>
          </div>
          
          <div className="bg-white p-8 rounded-xl shadow-xl border-t-4 border-red-600 flex flex-col items-center text-center">
            <MapPin className="w-10 h-10 text-red-600 mb-4" />
            <h3 className="text-xl font-bold mb-2">{t.locationLabel}</h3>
            <p className="text-gray-600">{t.locationValue}</p>
            <p className="text-sm text-gray-400 mt-1">{t.locationSub}</p>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-xl border-t-4 border-red-600 flex flex-col items-center text-center">
            <Users className="w-10 h-10 text-red-600 mb-4" />
            <h3 className="text-xl font-bold mb-2">{t.participantsLabel}</h3>
            <p className="text-gray-600">{t.participantsValue}</p>
            <p className="text-sm text-gray-400 mt-1">{t.participantsSub}</p>
          </div>
        </div>

        {/* Text Content */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
            <div>
                <h2 className="text-3xl font-bold text-gray-900 mb-6">{t.aboutTitle}</h2>
                <div className="prose text-gray-600 space-y-4 text-lg">
                    <p>{t.aboutP1}</p>
                    <p>{t.aboutP2}</p>
                    <div className="bg-red-50 p-4 border-l-4 border-red-600 rounded-r-lg mt-6">
                        <p className="font-semibold text-red-800">
                            {t.nextGames}
                        </p>
                    </div>
                </div>
            </div>
            <div className="bg-gray-100 rounded-2xl h-[500px] flex items-center justify-center relative overflow-hidden group shadow-lg">
                 {/* Poster Image */}
                 <img 
                    src={posterImage} 
                    alt="National Games 2026 Poster" 
                    className="w-full h-full object-contain bg-black" 
                    onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://via.placeholder.com/400x600?text=Poster+Image';
                    }}
                 />
            </div>
        </div>

        {/* Action Sections */}
        <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900 border-b pb-2">{t.moreInfo}</h2>
            <div className="grid md:grid-cols-2 gap-4">
                <a href="#" className="block p-4 bg-gray-50 hover:bg-red-50 rounded-lg border border-gray-200 hover:border-red-200 transition-colors group">
                    <h3 className="font-bold text-red-700 group-hover:text-red-800">{t.malmoTitle}</h3>
                    <p className="text-sm text-gray-500">{t.malmoDesc}</p>
                </a>
                <a href="#" className="block p-4 bg-gray-50 hover:bg-red-50 rounded-lg border border-gray-200 hover:border-red-200 transition-colors group">
                    <h3 className="font-bold text-red-700 group-hover:text-red-800">{t.rulesTitle}</h3>
                    <p className="text-sm text-gray-500">{t.rulesDesc}</p>
                </a>
                <a href="#" className="block p-4 bg-gray-50 hover:bg-red-50 rounded-lg border border-gray-200 hover:border-red-200 transition-colors group">
                    <h3 className="font-bold text-red-700 group-hover:text-red-800">{t.reliveTitle}</h3>
                    <p className="text-sm text-gray-500">{t.reliveDesc}</p>
                </a>
            </div>
        </div>

      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="container mx-auto px-4 grid md:grid-cols-4 gap-8">
            <div>
                <h4 className="font-bold text-lg mb-4">{t.contact}</h4>
                <p className="text-gray-400 text-sm">{t.address1}</p>
                <p className="text-gray-400 text-sm">{t.address2}</p>
                <p className="text-gray-400 text-sm mt-2">Tel: 02/779 93 13</p>
                <p className="text-gray-400 text-sm">info@specialolympics.be</p>
            </div>
            <div>
                <h4 className="font-bold text-lg mb-4">{t.quickLinks}</h4>
                <ul className="space-y-2 text-sm text-gray-400">
                    <li><a href="#" className="hover:text-white">{t.news}</a></li>
                    <li><a href="#" className="hover:text-white">{t.calendar}</a></li>
                    <li><a href="#" className="hover:text-white">{t.athletes}</a></li>
                    <li><a href="#" className="hover:text-white">{t.volunteers}</a></li>
                </ul>
            </div>
            <div className="col-span-2">
                 <div className="bg-gray-800 p-6 rounded-lg">
                    <h4 className="font-bold text-lg mb-2">{t.ready}</h4>
                    <p className="text-gray-400 mb-4">{t.readyDesc}</p>
                    <Button onClick={onStart} className="w-full bg-red-600 hover:bg-red-700">{t.startReg}</Button>
                 </div>
            </div>
        </div>
        <div className="container mx-auto px-4 mt-12 pt-8 border-t border-gray-800 text-center text-gray-500 text-sm">
            © 2026 Special Olympics Belgium. All rights reserved.
        </div>
      </footer>
    </div>
  );
};
