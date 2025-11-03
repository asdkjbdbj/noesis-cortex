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
    summaryLength: 50,
    summary: '',
    keyPoints: [],
    flashcards: []
  });

  const studyStyles = {
    visual: {
      icon: Brain,
      name: 'Visual',
      description: 'Ênfase em diagramas e conceitos visuais'
    },
    textual: {
      icon: FileText,
      name: 'Textual',
      description: 'Foco em leitura e compreensão de texto'
    },
    analytical: {
      icon: Zap,
      name: 'Analítico',
      description: 'Análise profunda e raciocínio lógico'
    },
    balanced: {
      icon: BookOpen,
      name: 'Balanceado',
      description: 'Combinação equilibrada de métodos'
    }
  };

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
    
    // Mock AI generation com delay progressivo
    setTimeout(() => {
      const wordCount = formData.originalText.split(' ').length;
      const targetLength = Math.floor((wordCount * formData.summaryLength) / 100);
      
      const mockKeyPoints = [
        {
          id: 1,
          title: 'Conceito Principal',
          description: 'Explicação do conceito central abordado no texto, destacando sua importância e relevância no contexto geral do assunto.'
        },
        {
          id: 2,
          title: 'Pontos Importantes',
          description: 'Detalhes específicos que complementam o entendimento, incluindo exemplos práticos e aplicações do conceito.'
        },
        {
          id: 3,
          title: 'Conclusões',
          description: 'Síntese final dos pontos abordados, relacionando todas as informações apresentadas de forma coerente.'
        }
      ];

      const mockFlashcards = [
        {
          id: 1,
          front: 'O que é o conceito principal?',
          back: 'É o tema central do texto, que estabelece a base para todo o conteúdo apresentado.'
        },
        {
          id: 2,
          front: 'Quais são as aplicações práticas?',
          back: 'As aplicações incluem diversos cenários do dia a dia onde o conceito pode ser utilizado de forma efetiva.'
        },
        {
          id: 3,
          front: 'Como relacionar os conceitos?',
          back: 'Os conceitos se relacionam através de conexões lógicas que formam um entendimento completo do assunto.'
        }
      ];

      const mockSummary = `**Resumo Inteligente Gerado pela IA**\n\n**Visão Geral:**\nO texto aborda de forma clara e objetiva os principais conceitos relacionados ao tema, apresentando uma estrutura bem organizada que facilita a compreensão.\n\n**Pontos Principais:**\n\n1. **Conceito Fundamental**: O texto estabelece as bases necessárias para compreensão do assunto, definindo os termos principais e sua importância no contexto.\n\n2. **Desenvolvimento**: São apresentados argumentos e exemplos que ilustram a aplicação prática dos conceitos discutidos, fortalecendo o entendimento.\n\n3. **Análise Crítica**: Uma reflexão sobre as implicações e desdobramentos do tema, considerando diferentes perspectivas.\n\n**Conclusão:**\nA síntese do conteúdo demonstra a interconexão entre os diferentes aspectos abordados, consolidando o aprendizado de forma efetiva.\n\n*Gerado em ${new Date().toLocaleString('pt-BR')} | Estilo: ${studyStyles[formData.studyStyle].name}*`;

      setFormData({ 
        ...formData, 
        summary: mockSummary,
        keyPoints: mockKeyPoints,
        flashcards: mockFlashcards
      });

      toast({
        title: 'Resumo gerado!',
        description: `Criado com ${mockKeyPoints.length} pontos-chave e ${mockFlashcards.length} flashcards.`
      });
      setGenerating(false);
    }, 3000);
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
    
    setTimeout(() => {
      toast({
        title: 'Resumo salvo!',
        description: `Salvo com ${formData.keyPoints.length} pontos-chave e ${formData.flashcards.length} flashcards.`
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
            <div className="flex items-center justify-between">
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
                  <p className="text-gray-400">Neura irá criar resumos personalizados com IA</p>
                </div>
              </div>
              <Button
                onClick={handleSubmit}
                disabled={loading || !formData.summary}
                className="bg-gradient-to-r from-[#8b5cf6] to-[#06b6d4] hover:opacity-90"
              >
                <Save className="w-4 h-4 mr-2" />
                {loading ? 'Salvando...' : 'Salvar Resumo'}
              </Button>
            </div>
          </div>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* Basic Info */}
              <div className="rounded-2xl bg-[#1a1a2e] border border-white/10 p-6">
                <h2 className="text-lg font-semibold mb-4">Informações</h2>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title" className="text-sm">Título</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="bg-[#0a0a1a]/50 border-white/10 text-white text-sm"
                      placeholder="Ex: Fotossíntese"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="studyStyle" className="text-sm">Estilo de Estudo</Label>
                    <Select 
                      value={formData.studyStyle} 
                      onValueChange={(value) => setFormData({ ...formData, studyStyle: value })}
                    >
                      <SelectTrigger className="bg-[#0a0a1a]/50 border-white/10 text-white">
                        <SelectValue placeholder="Selecione o estilo" />
                      </SelectTrigger>
                      <SelectContent className="bg-[#1a1a2e] border-white/10">
                        {Object.entries(studyStyles).map(([key, style]) => {
                          const Icon = style.icon;
                          return (
                            <SelectItem key={key} value={key}>
                              <div className="flex items-center gap-2">
                                <Icon className="w-4 h-4" />
                                <span>{style.name}</span>
                              </div>
                            </SelectItem>
                          );
                        })}
                      </SelectContent>
                    </Select>
                    <p className="text-xs text-gray-400">
                      {studyStyles[formData.studyStyle].description}
                    </p>
                  </div>

                  <div className="space-y-3">
                    <Label className="text-sm">Tamanho do Resumo ({formData.summaryLength}%)</Label>
                    <Slider
                      value={[formData.summaryLength]}
                      onValueChange={(value) => setFormData({ ...formData, summaryLength: value[0] })}
                      min={20}
                      max={80}
                      step={10}
                      className="w-full"
                    />
                    <div className="flex justify-between text-xs text-gray-400">
                      <span>Conciso</span>
                      <span>Detalhado</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stats */}
              {formData.summary && (
                <div className="rounded-2xl bg-gradient-to-br from-[#1a1a2e] to-[#0a0a1a] border border-[#8b5cf6]/30 p-6">
                  <h3 className="font-semibold mb-4 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-[#8b5cf6]" />
                    Conteúdo Gerado
                  </h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Pontos-chave</span>
                      <span className="font-semibold">{formData.keyPoints.length}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Flashcards</span>
                      <span className="font-semibold">{formData.flashcards.length}</span>
                    </div>
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">Palavras</span>
                      <span className="font-semibold">{formData.summary.split(' ').length}</span>
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Original Text */}
              <div className="rounded-2xl bg-[#1a1a2e] border border-white/10 p-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-xl font-semibold">Texto Original</h2>
                  <Button
                    type="button"
                    onClick={handleGenerate}
                    disabled={generating || !formData.originalText.trim()}
                    className="bg-gradient-to-r from-[#8b5cf6] to-[#06b6d4] hover:opacity-90"
                    size="sm"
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

Pode ser uma aula, artigo, capítulo de livro ou qualquer conteúdo de estudo. Quanto mais informação você fornecer, melhor será o resumo gerado pela IA."
                  required
                />
                {generating && (
                  <div className="mt-4 flex items-center gap-2 text-sm text-[#8b5cf6]">
                    <Sparkles className="w-4 h-4 animate-pulse" />
                    <span>Neura está analisando seu texto e gerando o resumo...</span>
                  </div>
                )}
              </div>

              {/* Generated Summary */}
              {formData.summary && (
                <>
                  <div className="rounded-2xl bg-gradient-to-br from-[#1a1a2e] to-[#0a0a1a] border border-[#8b5cf6]/30 p-6">
                    <div className="flex items-center gap-2 mb-4">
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

                  {/* Key Points */}
                  <div className="rounded-2xl bg-[#1a1a2e] border border-white/10 p-6">
                    <h3 className="text-lg font-semibold mb-4">Pontos-Chave</h3>
                    <div className="space-y-3">
                      {formData.keyPoints.map((point, index) => (
                        <div key={point.id} className="p-4 rounded-lg bg-[#0a0a1a]/50 border border-white/5">
                          <div className="flex items-start gap-3">
                            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-[#8b5cf6] to-[#06b6d4] flex items-center justify-center flex-shrink-0 text-xs font-bold">
                              {index + 1}
                            </div>
                            <div className="flex-1">
                              <h4 className="font-semibold mb-1">{point.title}</h4>
                              <p className="text-sm text-gray-400">{point.description}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Flashcards Preview */}
                  <div className="rounded-2xl bg-[#1a1a2e] border border-white/10 p-6">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold">Flashcards Gerados</h3>
                      <span className="text-sm text-gray-400">{formData.flashcards.length} cards</span>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {formData.flashcards.map((card, index) => (
                        <div key={card.id} className="group">
                          <div className="relative h-32 perspective-1000">
                            <div className="absolute inset-0 rounded-lg bg-gradient-to-br from-[#8b5cf6]/20 to-[#06b6d4]/20 border border-white/10 p-4 flex items-center justify-center text-center transition-all hover:border-[#8b5cf6]/50">
                              <div>
                                <div className="text-xs text-gray-400 mb-2">Pergunta {index + 1}</div>
                                <p className="text-sm font-medium">{card.front}</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <p className="text-xs text-gray-400 mt-4">
                      Os flashcards são gerados automaticamente para facilitar a memorização.
                    </p>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateSummaryPage;