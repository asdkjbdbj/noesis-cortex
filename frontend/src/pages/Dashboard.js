import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Button } from '../components/ui/button';
import { Brain, BookOpen, Sparkles, BarChart3, Plus, TrendingUp, Clock, Target } from 'lucide-react';
import { mockStats, mockMindMaps, mockSummaries } from '../mock';
import Sidebar from '../components/Sidebar';

const Dashboard = () => {
  const navigate = useNavigate();
  const { user } = useAuth();

  return (
    <div className="min-h-screen bg-[#0a0a1a] text-white flex">
      <Sidebar />
      
      <div className="flex-1 ml-64">
        {/* Header */}
        <div className="border-b border-white/10 bg-[#0a0a1a]/80 backdrop-blur-md sticky top-0 z-40">
          <div className="px-8 py-6">
            <h1 className="text-3xl font-bold mb-2">Bem-vindo de volta, {user?.name?.split(' ')[0]}</h1>
            <p className="text-gray-400">Confira suas estatísticas de hoje</p>
          </div>
        </div>

        <div className="p-8">
          {/* Stats Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            <div className="rounded-2xl bg-gradient-to-br from-[#1a1a2e] to-[#0a0a1a] border border-white/10 p-6 hover:border-[#3b82f6]/50 transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#3b82f6]/20 to-[#3b82f6]/5 flex items-center justify-center">
                  <Brain className="w-6 h-6 text-[#3b82f6]" />
                </div>
                <TrendingUp className="w-5 h-5 text-green-400" />
              </div>
              <h3 className="text-3xl font-bold mb-1">{mockStats.totalMindMaps}</h3>
              <p className="text-gray-400 text-sm">Mapas Mentais</p>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-[#1a1a2e] to-[#0a0a1a] border border-white/10 p-6 hover:border-[#8b5cf6]/50 transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#8b5cf6]/20 to-[#8b5cf6]/5 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-[#8b5cf6]" />
                </div>
                <TrendingUp className="w-5 h-5 text-green-400" />
              </div>
              <h3 className="text-3xl font-bold mb-1">{mockStats.totalSummaries}</h3>
              <p className="text-gray-400 text-sm">Resumos Gerados</p>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-[#1a1a2e] to-[#0a0a1a] border border-white/10 p-6 hover:border-[#06b6d4]/50 transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#06b6d4]/20 to-[#06b6d4]/5 flex items-center justify-center">
                  <BookOpen className="w-6 h-6 text-[#06b6d4]" />
                </div>
                <TrendingUp className="w-5 h-5 text-green-400" />
              </div>
              <h3 className="text-3xl font-bold mb-1">{mockStats.totalFlashcards}</h3>
              <p className="text-gray-400 text-sm">Flashcards</p>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-[#1a1a2e] to-[#0a0a1a] border border-white/10 p-6 hover:border-[#ec4899]/50 transition-all duration-300">
              <div className="flex items-center justify-between mb-4">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#ec4899]/20 to-[#ec4899]/5 flex items-center justify-center">
                  <Clock className="w-6 h-6 text-[#ec4899]" />
                </div>
                <Target className="w-5 h-5 text-blue-400" />
              </div>
              <h3 className="text-3xl font-bold mb-1">{mockStats.studyHours}h</h3>
              <p className="text-gray-400 text-sm">Horas de Estudo</p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-4">Ações Rápidas</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <button 
                onClick={() => navigate('/mind-maps/create')}
                className="group rounded-2xl bg-gradient-to-br from-[#1a1a2e] to-[#0a0a1a] border border-white/10 p-6 hover:border-[#3b82f6]/50 transition-all duration-300 text-left"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#3b82f6]/20 to-[#3b82f6]/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Brain className="w-6 h-6 text-[#3b82f6]" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Novo Mapa Mental</h3>
                <p className="text-sm text-gray-400">Crie um mapa mental para organizar suas ideias</p>
              </button>

              <button 
                onClick={() => navigate('/summaries/create')}
                className="group rounded-2xl bg-gradient-to-br from-[#1a1a2e] to-[#0a0a1a] border border-white/10 p-6 hover:border-[#8b5cf6]/50 transition-all duration-300 text-left"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#8b5cf6]/20 to-[#8b5cf6]/5 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <Sparkles className="w-6 h-6 text-[#8b5cf6]" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Gerar Resumo</h3>
                <p className="text-sm text-gray-400">Crie resumos inteligentes com IA</p>
              </button>

              <button 
                className="group rounded-2xl bg-gradient-to-br from-[#1a1a2e] to-[#0a0a1a] border border-white/10 p-6 hover:border-[#06b6d4]/50 transition-all duration-300 text-left opacity-60 cursor-not-allowed"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#06b6d4]/20 to-[#06b6d4]/5 flex items-center justify-center mb-4">
                  <BookOpen className="w-6 h-6 text-[#06b6d4]" />
                </div>
                <h3 className="text-lg font-semibold mb-2">Novo Flashcard</h3>
                <p className="text-sm text-gray-400">Em breve</p>
              </button>
            </div>
          </div>

          {/* Recent Mind Maps */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">Mapas Mentais Recentes</h2>
              <Button 
                variant="ghost" 
                className="text-[#3b82f6] hover:text-[#3b82f6]/80"
                onClick={() => navigate('/mind-maps')}
              >
                Ver todos
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockMindMaps.slice(0, 3).map((map) => (
                <div 
                  key={map.id}
                  onClick={() => navigate(`/mind-maps/${map.id}`)}
                  className="group cursor-pointer rounded-2xl bg-gradient-to-br from-[#1a1a2e] to-[#0a0a1a] border border-white/10 p-6 hover:border-[#3b82f6]/50 transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#3b82f6]/20 to-[#3b82f6]/5 flex items-center justify-center">
                      <Brain className="w-5 h-5 text-[#3b82f6]" />
                    </div>
                    <span className="text-xs text-gray-400">{map.updatedAt}</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-[#3b82f6] transition-colors">{map.title}</h3>
                  <p className="text-sm text-gray-400 line-clamp-2">{map.description}</p>
                  <div className="mt-4 flex items-center gap-2 text-xs text-gray-500">
                    <span>{map.nodes.length} nós</span>
                    <span>•</span>
                    <span>{map.edges.length} conexões</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Recent Summaries */}
          <div>
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold">Resumos Recentes</h2>
              <Button 
                variant="ghost" 
                className="text-[#8b5cf6] hover:text-[#8b5cf6]/80"
                onClick={() => navigate('/summaries')}
              >
                Ver todos
              </Button>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {mockSummaries.slice(0, 3).map((summary) => (
                <div 
                  key={summary.id}
                  onClick={() => navigate(`/summaries/${summary.id}`)}
                  className="group cursor-pointer rounded-2xl bg-gradient-to-br from-[#1a1a2e] to-[#0a0a1a] border border-white/10 p-6 hover:border-[#8b5cf6]/50 transition-all duration-300"
                >
                  <div className="flex items-start justify-between mb-4">
                    <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[#8b5cf6]/20 to-[#8b5cf6]/5 flex items-center justify-center">
                      <Sparkles className="w-5 h-5 text-[#8b5cf6]" />
                    </div>
                    <span className="text-xs text-gray-400">{summary.createdAt}</span>
                  </div>
                  <h3 className="text-lg font-semibold mb-2 group-hover:text-[#8b5cf6] transition-colors">{summary.title}</h3>
                  <p className="text-sm text-gray-400 line-clamp-3">{summary.summary}</p>
                  <div className="mt-4 flex items-center gap-2 flex-wrap">
                    {summary.tags.slice(0, 2).map((tag) => (
                      <span key={tag} className="px-2 py-1 text-xs rounded-full bg-[#8b5cf6]/10 text-[#8b5cf6] border border-[#8b5cf6]/20">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;