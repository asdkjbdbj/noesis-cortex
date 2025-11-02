import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Brain, Plus, Calendar, Search } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { mockMindMaps } from '../mock';
import Sidebar from '../components/Sidebar';

const MindMapsPage = () => {
  const navigate = useNavigate();
  const [searchQuery, setSearchQuery] = React.useState('');

  const filteredMaps = mockMindMaps.filter((map) =>
    map.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    map.description.toLowerCase().includes(searchQuery.toLowerCase())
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
                <h1 className="text-3xl font-bold mb-2">Mapas Mentais</h1>
                <p className="text-gray-400">Organize e visualize suas ideias</p>
              </div>
              <Button
                onClick={() => navigate('/mind-maps/create')}
                className="bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] hover:opacity-90"
              >
                <Plus className="w-5 h-5 mr-2" />
                Novo Mapa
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
                placeholder="Buscar mapas..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-11 bg-[#1a1a2e] border-white/10 text-white placeholder:text-gray-500"
              />
            </div>
          </div>

          {/* Maps Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredMaps.map((map) => (
              <div
                key={map.id}
                onClick={() => navigate(`/mind-maps/${map.id}`)}
                className="group cursor-pointer rounded-2xl bg-gradient-to-br from-[#1a1a2e] to-[#0a0a1a] border border-white/10 p-6 hover:border-[#3b82f6]/50 transition-all duration-300 hover:scale-105"
              >
                <div className="flex items-start justify-between mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#3b82f6]/20 to-[#3b82f6]/5 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Brain className="w-6 h-6 text-[#3b82f6]" />
                  </div>
                  <div className="flex items-center gap-1 text-xs text-gray-400">
                    <Calendar className="w-3 h-3" />
                    {map.updatedAt}
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-2 group-hover:text-[#3b82f6] transition-colors">
                  {map.title}
                </h3>
                <p className="text-sm text-gray-400 mb-4 line-clamp-2">{map.description}</p>
                <div className="flex items-center justify-between text-xs text-gray-500">
                  <span>{map.nodes.length} nós</span>
                  <span>•</span>
                  <span>{map.edges.length} conexões</span>
                </div>
              </div>
            ))}
          </div>

          {filteredMaps.length === 0 && (
            <div className="text-center py-16">
              <Brain className="w-16 h-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-400 mb-2">
                Nenhum mapa encontrado
              </h3>
              <p className="text-gray-500 mb-6">
                {searchQuery ? 'Tente uma busca diferente' : 'Crie seu primeiro mapa mental'}
              </p>
              {!searchQuery && (
                <Button
                  onClick={() => navigate('/mind-maps/create')}
                  className="bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] hover:opacity-90"
                >
                  <Plus className="w-5 h-5 mr-2" />
                  Criar Mapa Mental
                </Button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default MindMapsPage;