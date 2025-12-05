import React from 'react';
import { LayoutDashboard, FileText, Activity, BarChart2, Brain } from 'lucide-react';
import { ViewState } from '../types';

interface SidebarProps {
  currentView: ViewState;
  setView: (view: ViewState) => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ currentView, setView }) => {
  const menuItems = [
    { id: ViewState.DASHBOARD, label: 'Painel Geral', icon: LayoutDashboard },
    { id: ViewState.ASSESSMENT, label: 'Triagem & Avaliação', icon: FileText },
    { id: ViewState.INTERVENTIONS, label: 'Intervenções', icon: Activity },
    { id: ViewState.REPORTS, label: 'Relatórios & Evolução', icon: BarChart2 },
  ];

  return (
    <aside className="w-64 bg-white border-r border-slate-200 min-h-screen flex flex-col fixed left-0 top-0 z-10 hidden md:flex">
      <div className="p-6 flex items-center space-x-3 border-b border-slate-100">
        <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center text-white shadow-lg">
          <Brain size={24} />
        </div>
        <span className="text-xl font-bold text-slate-800 tracking-tight">Neural Kids</span>
      </div>

      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentView === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-indigo-50 text-indigo-700 font-semibold shadow-sm'
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-800'
              }`}
            >
              <Icon size={20} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-slate-100">
        <div className="bg-gradient-to-br from-purple-500 to-indigo-600 rounded-xl p-4 text-white">
          <h4 className="font-bold text-sm mb-1">Status Premium</h4>
          <p className="text-xs opacity-80 mb-3">Acesso Profissional Ativo</p>
          <button className="w-full bg-white/20 hover:bg-white/30 text-xs font-semibold py-2 rounded-lg transition-colors">
            Gerenciar
          </button>
        </div>
      </div>
    </aside>
  );
};