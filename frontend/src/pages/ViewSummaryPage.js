import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Sparkles, ArrowLeft, Edit, Trash2, Download, Share2, BookOpen, Calendar, Tag } from 'lucide-react';
import { mockSummaries } from '../mock';
import Sidebar from '../components/Sidebar';
import { useToast } from '../hooks/use-toast';

const ViewSummaryPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const summary = mockSummaries.find(s => s.id === id);

  if (!summary) {
    return (
      <div className="min-h-screen bg-[#0a0a1a] text-white flex items-center justify-center">
        <div className="text-center">
          <Sparkles className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-4">Resumo não encontrado</h2>
          <Button onClick={() => navigate('/summaries')}>Voltar</Button>
        </div>
      </div>
    );
  }

  const handleDelete = () => {
    toast({
      title: 'Resumo excluído',
      description: 'O resumo foi removido.'
    });
    navigate('/summaries');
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
                  <h1 className="text-3xl font-bold mb-1">{summary.title}</h1>
                  <div className="flex items-center gap-3 text-sm text-gray-400">
                    <div className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {summary.createdAt}
                    </div>
                    <span>•</span>
                    <div className="flex items-center gap-1">
                      <BookOpen className="w-4 h-4" />
                      {summary.flashcardsCount} flashcards
                    </div>
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm" className="border-white/10 hover:bg-white/5">
                  <Share2 className="w-4 h-4 mr-2" />
                  Compartilhar
                </Button>
                <Button variant="outline" size="sm" className="border-white/10 hover:bg-white/5">
                  <Download className="w-4 h-4 mr-2" />
                  Exportar
                </Button>
                <Button variant="outline" size="sm" className="border-white/10 hover:bg-white/5">
                  <Edit className="w-4 h-4 mr-2" />
                  Editar
                </Button>
                <Button 
                  variant="outline" 
                  size="sm" 
                  className="border-red-500/20 text-red-400 hover:bg-red-500/10"
                  onClick={handleDelete}
                >
                  <Trash2 className="w-4 h-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        <div className="p-8">
          <div className="max-w-5xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-6">
                {/* Summary */}
                <div className="rounded-2xl bg-gradient-to-br from-[#1a1a2e] to-[#0a0a1a] border border-[#8b5cf6]/30 p-8">
                  <div className="flex items-center gap-2 mb-6">
                    <Sparkles className="w-5 h-5 text-[#8b5cf6]" />
                    <h2 className="text-xl font-semibold">Resumo</h2>
                  </div>
                  <div className="prose prose-invert max-w-none">
                    <p className="text-gray-300 leading-relaxed whitespace-pre-line">
                      {summary.summary}
                    </p>
                  </div>
                </div>

                {/* Original Text */}
                <div className="rounded-2xl bg-[#1a1a2e] border border-white/10 p-8">
                  <h2 className="text-xl font-semibold mb-6">Texto Original</h2>
                  <div className="prose prose-invert max-w-none">
                    <p className="text-gray-400 leading-relaxed">
                      {summary.originalText}
                    </p>
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                <div className="rounded-2xl bg-[#1a1a2e] border border-white/10 p-6 sticky top-32 space-y-6">
                  {/* Info */}
                  <div>
                    <h3 className="font-semibold mb-4">Informações</h3>
                    <div className="space-y-3 text-sm">
                      <div>
                        <p className="text-gray-400 mb-1">Estilo de Estudo</p>
                        <p className="font-medium capitalize">{summary.studyStyle}</p>
                      </div>
                      <div>
                        <p className="text-gray-400 mb-1">Data de Criação</p>
                        <p className="font-medium">{summary.createdAt}</p>
                      </div>
                      <div>
                        <p className="text-gray-400 mb-1">Flashcards</p>
                        <p className="font-medium">{summary.flashcardsCount} gerados</p>
                      </div>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="pt-6 border-t border-white/10">
                    <div className="flex items-center gap-2 mb-3">
                      <Tag className="w-4 h-4 text-gray-400" />
                      <h3 className="font-semibold text-sm">Tags</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {summary.tags.map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1.5 text-xs rounded-full bg-[#8b5cf6]/10 text-[#8b5cf6] border border-[#8b5cf6]/20"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Quick Actions */}
                  <div className="pt-6 border-t border-white/10">
                    <h3 className="font-semibold mb-3 text-sm">Ações Rápidas</h3>
                    <div className="space-y-2">
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="w-full justify-start border-white/10 hover:bg-white/5"
                        disabled
                      >
                        <BookOpen className="w-4 h-4 mr-2" />
                        Ver Flashcards
                      </Button>
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="w-full justify-start border-white/10 hover:bg-white/5"
                        disabled
                      >
                        <Sparkles className="w-4 h-4 mr-2" />
                        Gerar Questões
                      </Button>
                    </div>
                    <p className="text-xs text-gray-500 mt-3">Funcionalidades em breve</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewSummaryPage;