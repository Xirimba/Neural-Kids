import React, { useState } from 'react';
import { AssessmentInput, AssessmentResult, AssessmentStatus } from '../types';
import { analyzeAssessment } from '../services/geminiService';
import { CheckCircle, AlertTriangle, AlertOctagon, Loader2, Save } from 'lucide-react';

interface AssessmentProps {
  onSaveResult: (result: AssessmentResult) => void;
  childAge: number;
}

export const Assessment: React.FC<AssessmentProps> = ({ onSaveResult, childAge }) => {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AssessmentResult | null>(null);
  
  const [formData, setFormData] = useState<AssessmentInput>({
    childAgeMonths: childAge,
    vocabularyList: '',
    motorSkills: {
      tongue_protrusion: false,
      lip_closure: false,
      chewing_rotation: false,
      sucking_straw: false,
    },
    cognitionChecklist: {
      eye_contact: false,
      pointing: false,
      follows_simple_instruction: false,
      imaginative_play: false,
    },
    notes: ''
  });

  const handleMotorChange = (key: string) => {
    setFormData(prev => ({
      ...prev,
      motorSkills: { ...prev.motorSkills, [key]: !prev.motorSkills[key] }
    }));
  };

  const handleCognitionChange = (key: string) => {
    setFormData(prev => ({
      ...prev,
      cognitionChecklist: { ...prev.cognitionChecklist, [key]: !prev.cognitionChecklist[key] }
    }));
  };

  const handleSubmit = async () => {
    setLoading(true);
    try {
      const analysis = await analyzeAssessment(formData);
      setResult(analysis);
      onSaveResult(analysis);
    } finally {
      setLoading(false);
    }
  };

  if (result) {
    return (
      <div className="space-y-6 animate-fade-in">
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
          <div className="flex justify-between items-start mb-6">
            <div>
              <h2 className="text-2xl font-bold text-slate-800">Resultado da Avaliação</h2>
              <p className="text-slate-500 text-sm">Realizada em {new Date(result.date).toLocaleDateString()}</p>
            </div>
            <button 
              onClick={() => setResult(null)}
              className="text-indigo-600 hover:text-indigo-800 text-sm font-semibold"
            >
              Nova Avaliação
            </button>
          </div>

          <div className={`p-4 rounded-xl border mb-6 flex items-center space-x-4 ${
            result.status === AssessmentStatus.NORMAL ? 'bg-green-50 border-green-200 text-green-800' :
            result.status === AssessmentStatus.WARNING ? 'bg-yellow-50 border-yellow-200 text-yellow-800' :
            'bg-red-50 border-red-200 text-red-800'
          }`}>
            {result.status === AssessmentStatus.NORMAL && <CheckCircle className="flex-shrink-0" />}
            {result.status === AssessmentStatus.WARNING && <AlertTriangle className="flex-shrink-0" />}
            {result.status === AssessmentStatus.ALERT && <AlertOctagon className="flex-shrink-0" />}
            
            <div>
              <h3 className="font-bold text-lg">{result.status}</h3>
              <p className="text-sm opacity-90">
                Desvio calculado: {result.deviationPercent > 0 ? '+' : ''}{result.deviationPercent}% da média esperada.
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h4 className="font-semibold text-slate-700 mb-3">Pontos Fortes</h4>
              <ul className="space-y-2">
                {result.strengths.map((s, i) => (
                  <li key={i} className="flex items-start text-sm text-slate-600">
                    <span className="w-1.5 h-1.5 bg-green-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-slate-700 mb-3">Áreas de Atenção</h4>
              <ul className="space-y-2">
                {result.improvements.map((s, i) => (
                  <li key={i} className="flex items-start text-sm text-slate-600">
                    <span className="w-1.5 h-1.5 bg-orange-500 rounded-full mt-1.5 mr-2 flex-shrink-0"></span>
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-slate-100">
            <h4 className="font-semibold text-slate-700 mb-2">Resumo Clínico (IA)</h4>
            <p className="text-slate-600 leading-relaxed text-sm bg-slate-50 p-4 rounded-lg">
              {result.summary}
            </p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800">Nova Triagem</h2>
        <p className="text-slate-500">Preencha os dados abaixo com base na observação da criança ({childAge} meses).</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        
        {/* Section 1: Language */}
        <div className="p-6 border-b border-slate-100">
          <h3 className="text-lg font-bold text-indigo-900 mb-4 flex items-center">
            <span className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-sm mr-3">1</span>
            Linguagem e Comunicação
          </h3>
          <div className="space-y-4">
            <label className="block text-sm font-medium text-slate-700">
              Liste as palavras que a criança fala (separadas por vírgula):
            </label>
            <textarea
              className="w-full border border-slate-300 rounded-lg p-3 text-sm focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
              rows={3}
              placeholder="Ex: mamãe, papai, água, bola, dá, não..."
              value={formData.vocabularyList}
              onChange={(e) => setFormData({...formData, vocabularyList: e.target.value})}
            />
            <p className="text-xs text-slate-400">O sistema filtrará repetições automaticamente.</p>
          </div>
        </div>

        {/* Section 2: Motor Skills */}
        <div className="p-6 border-b border-slate-100">
          <h3 className="text-lg font-bold text-indigo-900 mb-4 flex items-center">
            <span className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-sm mr-3">2</span>
            Motricidade Orofacial Primária
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {[
              { k: 'tongue_protrusion', l: 'Consegue colocar a língua para fora sob comando ou imitação?' },
              { k: 'lip_closure', l: 'Mantém os lábios fechados em repouso (sem esforço)?' },
              { k: 'chewing_rotation', l: 'Realiza movimentos rotatórios ao mastigar sólidos?' },
              { k: 'sucking_straw', l: 'Consegue sugar líquidos com canudo?' }
            ].map((item) => (
              <label key={item.k} className="flex items-start space-x-3 p-3 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer transition-colors">
                <input 
                  type="checkbox" 
                  className="mt-1 w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
                  checked={formData.motorSkills[item.k]}
                  onChange={() => handleMotorChange(item.k)}
                />
                <span className="text-sm text-slate-700">{item.l}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Section 3: Cognition */}
        <div className="p-6 border-b border-slate-100">
          <h3 className="text-lg font-bold text-indigo-900 mb-4 flex items-center">
            <span className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center text-sm mr-3">3</span>
            Cognição e Socioemocional
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
             {[
              { k: 'eye_contact', l: 'Mantém contato visual ao interagir?' },
              { k: 'pointing', l: 'Aponta para objetos de interesse?' },
              { k: 'follows_simple_instruction', l: 'Segue instruções simples (ex: "pegue o sapato")?' },
              { k: 'imaginative_play', l: 'Brinca de "faz de conta" (ex: dar comida à boneca)?' }
            ].map((item) => (
              <label key={item.k} className="flex items-start space-x-3 p-3 rounded-lg border border-slate-200 hover:bg-slate-50 cursor-pointer transition-colors">
                <input 
                  type="checkbox" 
                  className="mt-1 w-4 h-4 text-indigo-600 rounded focus:ring-indigo-500"
                  checked={formData.cognitionChecklist[item.k]}
                  onChange={() => handleCognitionChange(item.k)}
                />
                <span className="text-sm text-slate-700">{item.l}</span>
              </label>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div className="p-6 bg-slate-50">
           <label className="block text-sm font-medium text-slate-700 mb-2">
              Notas Observacionais Adicionais
            </label>
            <textarea
              className="w-full border border-slate-300 rounded-lg p-3 text-sm"
              rows={2}
              value={formData.notes}
              onChange={(e) => setFormData({...formData, notes: e.target.value})}
            />
        </div>

        <div className="p-6 bg-white border-t border-slate-100 flex justify-end">
          <button
            onClick={handleSubmit}
            disabled={loading}
            className="flex items-center px-6 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 font-semibold transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
          >
            {loading ? (
              <>
                <Loader2 className="animate-spin mr-2" size={20} />
                Analisando com IA...
              </>
            ) : (
              <>
                <Save className="mr-2" size={20} />
                Finalizar Triagem
              </>
            )}
          </button>
        </div>

      </div>
    </div>
  );
};
