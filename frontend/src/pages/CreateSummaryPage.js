import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Sparkles, Save, ArrowLeft, Wand2, FileText, BookOpen, Zap, Brain } from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import Sidebar from '../components/Sidebar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Slider } from '../components/ui/slider';

const CreateSummaryPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    originalText: '',
    studyStyle: 'balanced',
    summary: ''
  });

  const handleGenerate = async () => {
    if (!formData.originalText.trim()) {
      toast({
        title: 'Atenção',
        description: 'Digite o texto para gerar o resumo.',
        variant: 'destructive'
      });
      return;
    }

    setGenerating(true);
    
    // Mock AI generation
    setTimeout(() => {
      const mockSummary = `Resumo gerado pela IA:\n\nPontos principais do texto:\n- Conceito 1: Explicação resumida\n- Conceito 2: Detalhes importantes\n- Conceito 3: Informações relevantes\n\nConclusão: Síntese dos pontos abordados.`;
      setFormData({ ...formData, summary: mockSummary });
      toast({
        title: 'Resumo gerado!',
        description: 'O resumo foi criado com sucesso pela IA.'
      });
      setGenerating(false);
    }, 2000);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.summary.trim()) {
      toast({
        title: 'Atenção',
        description: 'Gere um resumo antes de salvar.',
        variant: 'destructive'
      });
      return;
    }

    setLoading(true);
    
    // Mock save
    setTimeout(() => {
      toast({
        title: 'Resumo salvo!',
        description: 'Seu resumo foi salvo com sucesso.'
      });
      navigate('/summaries');
      setLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-[#0a0a1a] text-white flex">
      <Sidebar />
      
      <div className="flex-1 ml-64">
        {/* Header */}
        <div className="border-b border-white/10 bg-[#0a0a1a]/80 backdrop-blur-md sticky top-0 z-40">
          <div className="px-8 py-6">
            <div className="flex items-center gap-4">
              <Button
                variant="ghost"
                onClick={() => navigate('/summaries')}
                className="text-gray-400 hover:text-white"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-3xl font-bold mb-2">Gerar Resumo Inteligente</h1>
                <p className="text-gray-400">Crie resumos personalizados com IA</p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-8">
          <div className="max-w-6xl mx-auto">
            <form onSubmit={handleSubmit} className="space-y-8">
              {/* Basic Info */}
              <div className="rounded-2xl bg-[#1a1a2e] border border-white/10 p-6">
                <h2 className="text-xl font-semibold mb-6">Informações Básicas</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="title">Título do Resumo</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="bg-[#0a0a1a]/50 border-white/10 text-white"
                      placeholder="Ex: Fotossíntese"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="studyStyle">Estilo de Estudo</Label>
                    <Select 
                      value={formData.studyStyle} 
                      onValueChange={(value) => setFormData({ ...formData, studyStyle: value })}
                    >
                      <SelectTrigger className="bg-[#0a0a1a]/50 border-white/10 text-white">
                        <SelectValue placeholder="Selecione o estilo" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#1a1a2e] border-white/10">
                        <SelectItem value="visual">Visual</SelectItem>
                        <SelectItem value="textual">Textual</SelectItem>
                        <SelectItem value="analytical">Analítico</SelectItem>
                        <SelectItem value="balanced">Balanceado</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              </div>

              {/* Original Text */}
              <div className="rounded-2xl bg-[#1a1a2e] border border-white/10 p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-semibold">Texto Original</h2>
                  <Button
                    type="button"
                    onClick={handleGenerate}
                    disabled={generating || !formData.originalText.trim()}
                    className="bg-gradient-to-r from-[#8b5cf6] to-[#06b6d4] hover:opacity-90"
                  >
                    <Wand2 className="w-4 h-4 mr-2" />
                    {generating ? 'Gerando...' : 'Gerar Resumo'}
                  </Button>
                </div>
                <Textarea
                  value={formData.originalText}
                  onChange={(e) => setFormData({ ...formData, originalText: e.target.value })}
                  className="bg-[#0a0a1a]/50 border-white/10 text-white min-h-64"
                  placeholder="Cole aqui o texto que você deseja resumir...

Pode ser uma aula, artigo, capítulo de livro ou qualquer conteúdo de estudo."
                  required
                />
              </div>

              {/* Generated Summary */}
              {formData.summary && (
                <div className="rounded-2xl bg-gradient-to-br from-[#1a1a2e] to-[#0a0a1a] border border-[#8b5cf6]/30 p-6">
                  <div className="flex items-center gap-2 mb-6">
                    <Sparkles className="w-5 h-5 text-[#8b5cf6]" />
                    <h2 className="text-xl font-semibold">Resumo Gerado</h2>
                  </div>
                  <Textarea
                    value={formData.summary}
                    onChange={(e) => setFormData({ ...formData, summary: e.target.value })}
                    className="bg-[#0a0a1a]/50 border-white/10 text-white min-h-64"
                  />
                  <p className="text-xs text-gray-400 mt-4">
                    Você pode editar o resumo gerado conforme necessário.
                  </p>
                </div>
              )}

              {/* Submit */}
              <div className="flex justify-end gap-4">
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => navigate('/summaries')}
                  className="border-white/10 hover:bg-white/5"
                >
                  Cancelar
                </Button>
                <Button
                  type="submit"
                  disabled={loading || !formData.summary}
                  className="bg-gradient-to-r from-[#8b5cf6] to-[#06b6d4] hover:opacity-90"
                >
                  <Save className="w-4 h-4 mr-2" />
                  {loading ? 'Salvando...' : 'Salvar Resumo'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateSummaryPage;