
import React, { useState, useMemo } from 'react';
import { PROJECTS } from '../constants';
import { useSiteImages } from '../context/ImageContext';
import ImageMarquee from '../components/ImageMarquee';
import HeroSlideshow from '../components/HeroSlideshow';
import SafeImage from '../components/SafeImage';

const Projects: React.FC = () => {
  const { getImage } = useSiteImages();
  const [activeFilter, setActiveFilter] = useState<string>('Tous');

  const categories = useMemo(() => ['Tous', ...new Set(PROJECTS.map(p => p.category))], []);
  
  const filteredProjects = useMemo(() => 
    activeFilter === 'Tous' ? PROJECTS : PROJECTS.filter(p => p.category === activeFilter)
  , [activeFilter]);

  const STATS = [
    { label: "Budget Global 2025", value: "5.1 Md", icon: "fa-wallet", color: "text-zig-green" },
    { label: "Investissement", value: "3.2 Md", icon: "fa-chart-line", color: "text-blue-600" },
    { label: "Recettes Services", value: "80 M", icon: "fa-hand-holding-usd", color: "text-zig-gold" },
    { label: "Infrastructure 2025", value: "335 M", icon: "fa-road", color: "text-zig-red" },
  ];

  return (
    <div className="bg-white min-h-screen pb-24">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex items-center justify-center overflow-hidden bg-zig-green">
        <HeroSlideshow overlayClassName="bg-black/50" />
        <div className="relative z-10 max-w-5xl px-4 text-center animate-fade-in-up">
            <span className="px-6 py-2 bg-zig-gold text-zig-green rounded-full text-[10px] font-black uppercase tracking-[0.5em] shadow-2xl mb-8 inline-block">
                Ziguinchor 2025 • Gestion & Transparence
            </span>
            <h1 className="text-6xl md:text-8xl font-black text-white font-heading uppercase tracking-tighter italic leading-none mb-6 drop-shadow-2xl">
                Plan <span className="text-zig-gold">D'Investissement</span>
            </h1>
            <p className="text-xl md:text-2xl text-white font-bold italic max-w-3xl mx-auto drop-shadow-md">
                "Transformer chaque franc de recette en service concret pour les populations de Ziguinchor."
            </p>
        </div>
      </section>

      <ImageMarquee />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16">
        
        {/* KPI Section Dynamique */}
        <section className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-24">
            {STATS.map((stat, idx) => (
                <div key={idx} className="bg-white p-8 rounded-[2.5rem] shadow-xl border border-gray-100 text-center hover:shadow-2xl transition-all transform hover:-translate-y-2">
                    <div className={`w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center mx-auto mb-4 ${stat.color}`}>
                        <i className={`fas ${stat.icon} text-xl`}></i>
                    </div>
                    <div className="text-3xl font-black text-gray-900 tracking-tighter">{stat.value} <span className="text-xs text-gray-400">FCFA</span></div>
                    <div className="text-[10px] font-black text-gray-400 uppercase tracking-widest mt-1">{stat.label}</div>
                </div>
            ))}
        </section>

        {/* Filters */}
        <div className="flex flex-wrap gap-3 justify-center mb-16">
            {categories.map(cat => (
                <button 
                    key={cat} 
                    onClick={() => setActiveFilter(cat)}
                    className={`px-8 py-4 rounded-[1.5rem] text-[10px] font-black uppercase tracking-widest transition-all border-2 ${activeFilter === cat ? 'bg-zig-green text-white border-zig-green shadow-xl' : 'bg-white text-gray-400 border-gray-50 hover:border-zig-green/20'}`}
                >
                    {cat}
                </button>
            ))}
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {filteredProjects.map((project) => (
                <div key={project.id} className="bg-white rounded-[3rem] shadow-xl overflow-hidden border border-gray-100 flex flex-col group hover:shadow-2xl transition-all duration-500 transform hover:-translate-y-3">
                    <div className="relative h-64 overflow-hidden">
                        <SafeImage 
                          src={project.imageUrl} 
                          alt={project.title} 
                          containerClassName="w-full h-full"
                          className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" 
                        />
                        <div className="absolute top-6 left-6">
                            <span className={`px-4 py-1.5 rounded-lg text-[10px] font-black uppercase tracking-widest shadow-lg ${
                                project.status === 'Livré' ? 'bg-green-600 text-white' : 
                                project.status === 'En cours' ? 'bg-zig-gold text-zig-green' : 'bg-gray-800 text-white'
                            }`}>
                                {project.status}
                            </span>
                        </div>
                    </div>
                    <div className="p-8 flex-grow">
                        <div className="text-[9px] font-black text-zig-green uppercase tracking-[0.3em] mb-4">{project.category}</div>
                        <h3 className="text-2xl font-black text-gray-900 mb-4 uppercase tracking-tighter italic leading-tight group-hover:text-zig-green transition-colors">{project.title}</h3>
                        <p className="text-gray-500 text-sm font-medium leading-relaxed mb-8 line-clamp-3 italic">"{project.description}"</p>
                        
                        <div className="space-y-4 pt-6 border-t border-gray-50">
                            <div className="flex justify-between items-center">
                                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Budget Inscrit :</span>
                                <span className="text-sm font-black text-gray-900">{project.budget}</span>
                            </div>
                            <div className="flex justify-between items-center">
                                <span className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Zone d'Impact :</span>
                                <span className="text-xs font-bold text-zig-green">{project.impact}</span>
                            </div>
                        </div>
                    </div>
                </div>
            ))}
        </div>

        {/* Budget Focus Section (Source: PDF GFIL) */}
        <section className="mt-24 bg-gray-900 rounded-[4rem] p-10 md:p-20 text-white shadow-2xl relative overflow-hidden border-b-[12px] border-zig-gold">
            <div className="absolute top-0 right-0 p-12 opacity-5">
                <i className="fas fa-coins text-[20rem]"></i>
            </div>
            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                <div>
                    <span className="text-zig-gold font-black text-xs uppercase tracking-[0.5em] mb-4 block">Focus Budgétaire 2025</span>
                    <h2 className="text-4xl md:text-6xl font-black uppercase tracking-tighter italic mb-8">Où va votre <span className="text-zig-gold">argent ?</span></h2>
                    <p className="text-xl text-gray-300 font-medium leading-relaxed italic mb-10">
                        "La Mairie mobilise ses ressources propres (Marchés, État Civil, Publicité) pour financer des infrastructures qui transforment votre quotidien."
                    </p>
                    <div className="space-y-4">
                        <div className="flex items-center gap-6 p-4 bg-white/5 rounded-2xl border border-white/10">
                            <div className="text-zig-gold text-2xl w-12 text-center"><i className="fas fa-futbol"></i></div>
                            <div className="flex-1">
                                <p className="text-[10px] font-black uppercase text-gray-400">Jeunesse & Sport</p>
                                <p className="text-lg font-black">400 Millions FCFA</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-6 p-4 bg-white/5 rounded-2xl border border-white/10">
                            <div className="text-zig-gold text-2xl w-12 text-center"><i className="fas fa-graduation-cap"></i></div>
                            <div className="flex-1">
                                <p className="text-[10px] font-black uppercase text-gray-400">Équipements Scolaires</p>
                                <p className="text-lg font-black">250 Millions FCFA</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-6 p-4 bg-white/5 rounded-2xl border border-white/10">
                            <div className="text-zig-gold text-2xl w-12 text-center"><i className="fas fa-hospital-user"></i></div>
                            <div className="flex-1">
                                <p className="text-[10px] font-black uppercase text-gray-400">Santé & Social</p>
                                <p className="text-lg font-black">159 Millions FCFA</p>
                            </div>
                        </div>
                    </div>
                </div>
                <div className="relative">
                    <div className="bg-white/10 backdrop-blur-md p-10 rounded-[3rem] border border-white/20">
                         <h4 className="text-2xl font-black mb-6 uppercase">Recettes Digitales</h4>
                         <div className="space-y-6">
                            <div>
                                <div className="flex justify-between text-xs font-black uppercase tracking-widest mb-2">
                                    <span>Actes d'État Civil</span>
                                    <span className="text-zig-gold">54.5 M FCFA</span>
                                </div>
                                <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                                    <div className="h-full bg-zig-gold" style={{width: '85%'}}></div>
                                </div>
                            </div>
                            <div>
                                <div className="flex justify-between text-xs font-black uppercase tracking-widest mb-2">
                                    <span>Publicité Municipale</span>
                                    <span className="text-zig-gold">130 M FCFA</span>
                                </div>
                                <div className="w-full h-2 bg-white/10 rounded-full overflow-hidden">
                                    <div className="h-full bg-zig-gold" style={{width: '95%'}}></div>
                                </div>
                            </div>
                            <p className="text-[10px] text-gray-400 italic mt-8 text-center">Source : Préparation du Budget V.1 - Gestion 2025</p>
                         </div>
                    </div>
                </div>
            </div>
        </section>
      </div>
    </div>
  );
};

export default Projects;
