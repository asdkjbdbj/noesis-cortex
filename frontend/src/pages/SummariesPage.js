import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, Plus, Calendar, Search, Tag } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { mockSummaries } from '../mock';
import Sidebar from '../components/Sidebar';

const SummariesPage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = React.useState('');

  const filteredSummaries = mockSummaries.filter((summary) =>
    summary.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    summary.summary.toLowerCase().includes(searchQuery.toLowerCase()) ||
    summary.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  return (
    <div className="min-h-screen bg-[#0a0a1a] text-white flex">
      <Sidebar />
      
      <div className="flex-1 ml-64">
        {/* Header */}
        <div className="border-b border-white/10 bg-[#0a0a1a]/80 backdrop-blur-md sticky top-0 z-40">
          <div className="px-8 py-6">
            <div className="flex items-center justify-between">
              <div>
                <h1 className="text-3xl font-bold mb-2">Resumos Inteligentes</h1>
                <p className="text-gray-400">Seus resumos gerados com IA</p>
              </div>
              <Button
                onClick={() => navigate('/summaries/create')}
                className="bg-gradient-to-r from-[#8b5cf6] to-[#06b6d4] hover:opacity-90"
              >
                <Plus className="w-5 h-5 mr-2" />
                Novo Resumo
              </Button>
            </div>
          </div>
        </div>

        <div className="p-8">
          {/* Search */}
          <div className="mb-8">
            <div className="relative max-w-md">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <Input
                type="text"
                placeholder="Buscar resumos..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-11 bg-[#1a1a2e] border-white/10 text-white placeholder:text-gray-500"
              />
            </div>
          </div>

          {/* Summaries Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredSummaries.map((summary) => (
              <div
                key={summary.id}
                onClick={() => navigate(`/summaries/${summary.id}`)}
                className="group cursor-pointer rounded-2xl bg-gradient-to-br from-[#1a1a2e] to-[#0a0a1a] border border-white/10 p-6 hover:border-[#8b5cf6]/50 transition-all duration-300 hover:scale-105"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#8b5cf6]/20 to-[#8b5cf6]/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Sparkles className="w-6 h-6 text-[#8b5cf6]" />
                  </div>
                  <div className="flex items-center gap-1 text-xs text-gray-400">
                    <Calendar className="w-3 h-3" />
                    {summary.createdAt}
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-3 group-hover:text-[#8b5cf6] transition-colors">
                  {summary.title}
                </h3>
                <p className="text-sm text-gray-400 mb-4 line-clamp-3">{summary.summary}</p>
                <div className="flex items-center gap-2 flex-wrap mb-3">
                  {summary.tags.slice(0, 3).map((tag) => (
                    <span
                      key={tag}
                      className="px-2 py-1 text-xs rounded-full bg-[#8b5cf6]/10 text-[#8b5cf6] border border-[#8b5cf6]/20"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="text-xs text-gray-500">
                  {summary.flashcardsCount} flashcards
                </div>
              </div>
            ))}
          </div>

          {filteredSummaries.length === 0 && (
            <div className="text-center py-16">
              <Sparkles className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-400 mb-2">
                Nenhum resumo encontrado
              </h3>
              <p className="text-gray-500 mb-6">
                {searchQuery ? 'Tente uma busca diferente' : 'Crie seu primeiro resumo inteligente'}
              </p>
              {!searchQuery && (
                <Button
                  onClick={() => navigate('/summaries/create')}
                  className="bg-gradient-to-r from-[#8b5cf6] to-[#06b6d4] hover:opacity-90"
                >
                  <Plus className="w-5 h-5 mr-2" />
                  Gerar Resumo
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SummariesPage;