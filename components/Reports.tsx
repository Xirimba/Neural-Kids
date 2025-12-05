import React from 'react';
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  BarChart,
  Bar,
  Legend
} from 'recharts';
import { AssessmentResult } from '../types';

interface ReportsProps {
  history: AssessmentResult[];
}

// Mock historical data generation if history is empty
const generateMockData = () => [
  { month: 'Jan', vocab: 10, deviation: -15 },
  { month: 'Fev', vocab: 15, deviation: -12 },
  { month: 'Mar', vocab: 25, deviation: -8 },
  { month: 'Abr', vocab: 40, deviation: -5 },
  { month: 'Mai', vocab: 55, deviation: -2 },
  { month: 'Jun', vocab: 80, deviation: 2 },
];

export const Reports: React.FC<ReportsProps> = ({ history }) => {
  const data = generateMockData();

  return (
    <div className="space-y-8 animate-fade-in">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold text-slate-800">Relatórios de Progresso</h2>
          <p className="text-slate-500">Indicadores de eficácia baseados nas triagens.</p>
        </div>
        <button className="px-4 py-2 bg-white border border-slate-300 rounded-lg text-sm font-semibold text-slate-700 hover:bg-slate-50">
          Exportar PDF
        </button>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        
        {/* Chart 1: Vocabulary Growth */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="font-bold text-lg text-slate-800 mb-6">Crescimento de Vocabulário</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="month" stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #E2E8F0', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="vocab" 
                  stroke="#4F46E5" 
                  strokeWidth={3}
                  dot={{ r: 4, fill: '#4F46E5', strokeWidth: 2, stroke: '#fff' }}
                  activeDot={{ r: 6 }}
                  name="Palavras Únicas"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
          <p className="text-xs text-center text-slate-400 mt-2">Total de palavras expressivas únicas por mês</p>
        </div>

        {/* Chart 2: Deviation Reduction */}
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
          <h3 className="font-bold text-lg text-slate-800 mb-6">Redução do Desvio Padrão (%)</h3>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={data}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E2E8F0" />
                <XAxis dataKey="month" stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#64748B" fontSize={12} tickLine={false} axisLine={false} />
                <Tooltip 
                  cursor={{fill: '#F1F5F9'}}
                  contentStyle={{ backgroundColor: '#fff', borderRadius: '8px', border: '1px solid #E2E8F0' }}
                />
                <Legend iconType="circle" />
                <Bar 
                  dataKey="deviation" 
                  fill="#10B981" 
                  radius={[4, 4, 0, 0]} 
                  name="Desvio (%)"
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <p className="text-xs text-center text-slate-400 mt-2">Evolução em relação aos marcos normativos (0 = Padrão)</p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-xl p-6 text-white shadow-lg">
            <h4 className="opacity-80 text-sm font-medium mb-1">Engajamento</h4>
            <div className="text-3xl font-bold">87%</div>
            <div className="mt-2 text-xs bg-white/20 inline-block px-2 py-1 rounded">Taxa de conclusão de sessões</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            <h4 className="text-slate-500 text-sm font-medium mb-1">Última Triagem</h4>
            <div className="text-3xl font-bold text-slate-800">12 dias</div>
            <div className="mt-2 text-xs text-slate-400">Recomendado: a cada 30 dias</div>
        </div>
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm">
            <h4 className="text-slate-500 text-sm font-medium mb-1">Exercícios Realizados</h4>
            <div className="text-3xl font-bold text-slate-800">24</div>
            <div className="mt-2 text-xs text-green-600 font-bold">↑ 12% vs mês anterior</div>
        </div>
      </div>
    </div>
  );
};