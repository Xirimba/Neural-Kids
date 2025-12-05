import React, { useState } from 'react';
import { Play, Clock, Filter, CheckCircle2 } from 'lucide-react';
import { AreaType, Exercise } from '../types';

export const Interventions: React.FC = () => {
  const [filter, setFilter] = useState<AreaType | 'ALL'>('ALL');
  
  // Mock Data
  const exercises: Exercise[] = [
    {
      id: '1',
      title: 'Estímulo da Língua com Espátula',
      category: AreaType.MOTOR_OROFACIAL,
      duration: '5 min',
      description: 'Exercício para fortalecimento e mobilidade lateral da língua.',
      videoPlaceholderColor: 'bg-blue-100'
    },
    {
      id: '2',
      title: 'Soprar Bolinhas de Sabão',
      category: AreaType.MOTOR_OROFACIAL,
      duration: '10 min',
      description: 'Atividade lúdica para controle respiratório e vedamento labial.',
      videoPlaceholderColor: 'bg-pink-100'
    },
    {
      id: '3',
      title: 'Nomeação de Objetos Diários',
      category: AreaType.LANGUAGE,
      duration: '15 min',
      description: 'Rotina de banho focada em expandir vocabulário de higiene.',
      videoPlaceholderColor: 'bg-green-100'
    },
    {
      id: '4',
      title: 'Brincadeira de Esconder',
      category: AreaType.COGNITION,
      duration: '20 min',
      description: 'Trabalha a permanência do objeto e atenção compartilhada.',
      videoPlaceholderColor: 'bg-yellow-100'
    }
  ];

  const filtered = filter === 'ALL' ? exercises : exercises.filter(e => e.category === filter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Biblioteca de Intervenções</h2>
          <p className="text-slate-500">Atividades guiadas para realizar em casa.</p>
        </div>
        
        <div className="flex items-center space-x-2 bg-white p-1 rounded-lg border border-slate-200">
          <Filter size={16} className="text-slate-400 ml-2" />
          <select 
            className="bg-transparent text-sm font-medium text-slate-600 focus:outline-none p-2 cursor-pointer"
            value={filter}
            onChange={(e) => setFilter(e.target.value as any)}
          >
            <option value="ALL">Todas as Áreas</option>
            <option value={AreaType.LANGUAGE}>Linguagem</option>
            <option value={AreaType.MOTOR_OROFACIAL}>Motricidade</option>
            <option value={AreaType.COGNITION}>Cognição</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map(ex => (
          <div key={ex.id} className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md transition-shadow group cursor-pointer">
            <div className={`h-40 ${ex.videoPlaceholderColor} relative flex items-center justify-center group-hover:opacity-90 transition-opacity`}>
              <div className="w-12 h-12 bg-white/90 rounded-full flex items-center justify-center text-indigo-600 shadow-lg">
                <Play size={20} className="ml-1" />
              </div>
              <span className="absolute bottom-2 right-2 bg-black/50 text-white text-xs px-2 py-1 rounded backdrop-blur-sm flex items-center">
                <Clock size={12} className="mr-1" /> {ex.duration}
              </span>
            </div>
            
            <div className="p-5">
              <div className="flex justify-between items-start mb-2">
                <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider bg-indigo-50 px-2 py-1 rounded">
                  {ex.category.split(' ')[0]}
                </span>
                <button className="text-slate-300 hover:text-green-500">
                  <CheckCircle2 size={20} />
                </button>
              </div>
              
              <h3 className="font-bold text-slate-800 mb-2">{ex.title}</h3>
              <p className="text-sm text-slate-500 line-clamp-2">{ex.description}</p>
              
              <div className="mt-4 pt-4 border-t border-slate-50 flex items-center justify-between">
                <button className="text-sm font-semibold text-indigo-600 hover:text-indigo-800">
                  Iniciar Sessão
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};