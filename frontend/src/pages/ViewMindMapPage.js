import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Brain, ArrowLeft, Edit, Trash2, Download, Share2 } from 'lucide-react';
import { mockMindMaps } from '../mock';
import Sidebar from '../components/Sidebar';
import { useToast } from '../hooks/use-toast';

const ViewMindMapPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toast } = useToast();
  const map = mockMindMaps.find(m => m.id === id);

  if (!map) {
    return (
      <div className="min-h-screen bg-[#0a0a1a] text-white flex items-center justify-center">
        <div className="text-center">
          <Brain className="w-16 h-16 text-gray-600 mx-auto mb-4" />
          <h2 className="text-2xl font-bold mb-4">Mapa não encontrado</h2>
          <Button onClick={() => navigate('/mind-maps')}>Voltar</Button>
        </div>
      </div>
    );
  }

  const handleDelete = () => {
    toast({
      title: 'Mapa excluído',
      description: 'O mapa mental foi removido.'
    });
    navigate('/mind-maps');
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
                  onClick={() => navigate('/mind-maps')}
                  className="text-gray-400 hover:text-white"
                >
                  <ArrowLeft className="w-5 h-5" />
                </Button>
                <div>
                  <h1 className="text-3xl font-bold mb-1">{map.title}</h1>
                  <p className="text-gray-400">{map.description}</p>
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
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Info Sidebar */}
            <div className="lg:col-span-1">
              <div className="rounded-2xl bg-[#1a1a2e] border border-white/10 p-6 sticky top-32">
                <h3 className="font-semibold mb-4">Informações</h3>
                <div className="space-y-4 text-sm">
                  <div>
                    <p className="text-gray-400 mb-1">Criado em</p>
                    <p className="font-medium">{map.createdAt}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 mb-1">Atualizado em</p>
                    <p className="font-medium">{map.updatedAt}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 mb-1">Conceitos</p>
                    <p className="font-medium">{map.nodes.length} nós</p>
                  </div>
                  <div>
                    <p className="text-gray-400 mb-1">Conexões</p>
                    <p className="font-medium">{map.edges.length} links</p>
                  </div>
                </div>

                <div className="mt-6 pt-6 border-t border-white/10">
                  <h4 className="font-semibold mb-3 text-sm">Conceitos</h4>
                  <div className="space-y-2">
                    {map.nodes.map((node) => (
                      <div key={node.id} className="flex items-center gap-2 text-sm">
                        <div
                          className="w-3 h-3 rounded-full"
                          style={{ backgroundColor: node.color }}
                        />
                        <span className="text-gray-300">{node.label}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Map Canvas */}
            <div className="lg:col-span-3">
              <div className="rounded-2xl bg-[#1a1a2e] border border-white/10 p-8 min-h-[700px] relative">
                <svg className="w-full h-full">
                  {/* Draw edges */}
                  {map.edges.map((edge, index) => {
                    const fromNode = map.nodes.find(n => n.id === edge.from);
                    const toNode = map.nodes.find(n => n.id === edge.to);
                    if (!fromNode || !toNode) return null;
                    return (
                      <line
                        key={`edge-${index}`}
                        x1={fromNode.x}
                        y1={fromNode.y}
                        x2={toNode.x}
                        y2={toNode.y}
                        stroke="rgba(255,255,255,0.15)"
                        strokeWidth="2"
                        strokeDasharray="5,5"
                      />
                    );
                  })}
                  
                  {/* Draw nodes */}
                  {map.nodes.map((node) => (
                    <g key={node.id}>
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r="50"
                        fill={node.color}
                        opacity="0.15"
                      />
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r="40"
                        fill={node.color}
                        opacity="0.4"
                      />
                      <circle
                        cx={node.x}
                        cy={node.y}
                        r="30"
                        fill={node.color}
                        opacity="0.8"
                      />
                      <text
                        x={node.x}
                        y={node.y + 5}
                        textAnchor="middle"
                        fill="white"
                        fontSize="14"
                        fontWeight="600"
                      >
                        {node.label}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ViewMindMapPage;