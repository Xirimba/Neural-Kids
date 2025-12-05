import React, { useState, useEffect } from 'react';
import { ViewState, AssessmentResult, ChildProfile } from './types';
import { Sidebar } from './components/Sidebar';
import { Assessment } from './components/Assessment';
import { Interventions } from './components/Interventions';
import { Reports } from './components/Reports';
import { generateRecommendation } from './services/geminiService';
import { Menu, Bell, User } from 'lucide-react';

const App: React.FC = () => {
  const [currentView, setView] = useState<ViewState>(ViewState.DASHBOARD);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [aiTip, setAiTip] = useState<string>("Carregando dica do dia...");

  // Mock Child Profile
  const [child] = useState<ChildProfile>({
    name: 'Alice',
    birthDate: '2022-05-15',
    currentAgeMonths: 24
  });

  const [assessmentHistory, setAssessmentHistory] = useState<AssessmentResult[]>([]);

  useEffect(() => {
    // Load a daily tip on mount
    generateRecommendation('linguagem', child.currentAgeMonths).then(setAiTip);
  }, [child.currentAgeMonths]);

  const handleSaveResult = (result: AssessmentResult) => {
    setAssessmentHistory([result, ...assessmentHistory]);
    setView(ViewState.REPORTS);
  };

  const renderContent = () => {
    switch (currentView) {
      case ViewState.ASSESSMENT:
        return <Assessment childAge={child.currentAgeMonths} onSaveResult={handleSaveResult} />;
      case ViewState.INTERVENTIONS:
        return <Interventions />;
      case ViewState.REPORTS:
        return <Reports history={assessmentHistory} />;
      case ViewState.DASHBOARD:
      default:
        return (
          <div className="space-y-8 animate-fade-in">
            {/* Welcome Header */}
            <div className="bg-indigo-600 rounded-3xl p-8 text-white shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-5 rounded-full -mr-16 -mt-16 pointer-events-none"></div>
              <div className="relative z-10">
                <h2 className="text-3xl font-bold mb-2">Olá, Família da {child.name}!</h2>
                <p className="opacity-90 max-w-xl">
                  Estamos acompanhando o desenvolvimento de {child.currentAgeMonths} meses.
                  Hoje é um ótimo dia para estimular novas palavras.
                </p>
                <button 
                  onClick={() => setView(ViewState.INTERVENTIONS)}
                  className="mt-6 bg-white text-indigo-700 px-6 py-2.5 rounded-lg font-bold text-sm hover:bg-indigo-50 transition shadow-lg"
                >
                  Continuar Exercícios Diários
                </button>
              </div>
            </div>

            {/* AI Tip Card */}
            <div className="bg-gradient-to-r from-amber-50 to-orange-50 border border-orange-100 p-6 rounded-2xl flex items-start gap-4">
               <div className="bg-orange-100 p-2 rounded-lg text-orange-600">
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                   <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                 </svg>
               </div>
               <div>
                 <h4 className="font-bold text-orange-800 text-sm uppercase tracking-wide mb-1">Dica Inteligente (IA)</h4>
                 <p className="text-orange-900/80 text-sm leading-relaxed">{aiTip}</p>
               </div>
            </div>

            {/* Quick Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition cursor-pointer" onClick={() => setView(ViewState.ASSESSMENT)}>
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-blue-50 text-blue-600 rounded-xl">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>
                  </div>
                  <span className="text-xs font-semibold bg-green-100 text-green-700 px-2 py-1 rounded">Em dia</span>
                </div>
                <h3 className="font-bold text-slate-800 text-lg">Triagem</h3>
                <p className="text-slate-500 text-sm mt-1">Última avaliação: 15 dias atrás</p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition cursor-pointer" onClick={() => setView(ViewState.INTERVENTIONS)}>
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-purple-50 text-purple-600 rounded-xl">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path></svg>
                  </div>
                  <span className="text-xs font-semibold bg-indigo-100 text-indigo-700 px-2 py-1 rounded">2 pendentes</span>
                </div>
                <h3 className="font-bold text-slate-800 text-lg">Exercícios</h3>
                <p className="text-slate-500 text-sm mt-1">Próximo: Estímulo de Soprar</p>
              </div>

              <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition cursor-pointer" onClick={() => setView(ViewState.REPORTS)}>
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-teal-50 text-teal-600 rounded-xl">
                    <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"></path></svg>
                  </div>
                  <span className="text-xs font-semibold text-slate-400 px-2 py-1 rounded">Mensal</span>
                </div>
                <h3 className="font-bold text-slate-800 text-lg">Evolução</h3>
                <p className="text-slate-500 text-sm mt-1">+15% novas palavras</p>
              </div>
            </div>
          </div>
        );
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 flex font-sans">
      <Sidebar currentView={currentView} setView={setView} />
      
      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-20 bg-black/50 md:hidden" onClick={() => setMobileMenuOpen(false)}>
           <div className="w-64 bg-white h-full" onClick={e => e.stopPropagation()}>
             {/* Reusing sidebar logic conceptually, simpler for mobile */}
             <div className="p-4 border-b">
               <h2 className="font-bold text-xl text-indigo-700">Neural Kids</h2>
             </div>
             <nav className="p-4 space-y-2">
                {[
                  { id: ViewState.DASHBOARD, label: 'Painel Geral' },
                  { id: ViewState.ASSESSMENT, label: 'Triagem' },
                  { id: ViewState.INTERVENTIONS, label: 'Intervenções' },
                  { id: ViewState.REPORTS, label: 'Relatórios' },
                ].map(item => (
                  <button 
                    key={item.id}
                    onClick={() => { setView(item.id); setMobileMenuOpen(false); }}
                    className="block w-full text-left p-3 rounded-lg hover:bg-slate-100 text-slate-700 font-medium"
                  >
                    {item.label}
                  </button>
                ))}
             </nav>
           </div>
        </div>
      )}

      <main className="flex-1 md:ml-64 p-4 md:p-8">
        {/* Header */}
        <header className="flex justify-between items-center mb-8">
          <div className="flex items-center">
            <button className="md:hidden mr-4 text-slate-600" onClick={() => setMobileMenuOpen(true)}>
              <Menu />
            </button>
            <h1 className="text-2xl font-extrabold text-slate-800 hidden md:block">
              {currentView === ViewState.DASHBOARD && 'Painel Principal'}
              {currentView === ViewState.ASSESSMENT && 'Avaliação'}
              {currentView === ViewState.INTERVENTIONS && 'Intervenções'}
              {currentView === ViewState.REPORTS && 'Relatórios'}
            </h1>
          </div>

          <div className="flex items-center space-x-4">
            <button className="p-2 text-slate-400 hover:text-indigo-600 transition relative">
              <Bell size={24} />
              <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-slate-50"></span>
            </button>
            <div className="flex items-center space-x-3 bg-white pl-2 pr-4 py-1.5 rounded-full shadow-sm border border-slate-200">
              <div className="w-8 h-8 bg-indigo-100 rounded-full flex items-center justify-center text-indigo-700">
                <User size={16} />
              </div>
              <span className="text-sm font-semibold text-slate-700">Maria (Mãe)</span>
            </div>
          </div>
        </header>

        {renderContent()}
      </main>
    </div>
  );
};

export default App;