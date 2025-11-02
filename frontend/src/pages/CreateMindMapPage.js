import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Brain, Plus, Trash2, Save, ArrowLeft } from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import Sidebar from '../components/Sidebar';

const CreateMindMapPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    description: ''
  });
  const [nodes, setNodes] = useState([]);
  const [selectedNode, setSelectedNode] = useState(null);

  const addNode = () => {
    const newNode = {
      id: `n${nodes.length + 1}`,
      label: `Conceito ${nodes.length + 1}`,
      x: 250 + Math.random() * 100,
      y: 150 + Math.random() * 100,
      color: ['#3b82f6', '#8b5cf6', '#06b6d4', '#ec4899'][Math.floor(Math.random() * 4)]
    };
    setNodes([...nodes, newNode]);
  };

  const removeNode = (id) => {
    setNodes(nodes.filter(node => node.id !== id));
    if (selectedNode?.id === id) {
      setSelectedNode(null);
    }
  };

  const updateNode = (id, updates) => {
    setNodes(nodes.map(node => node.id === id ? { ...node, ...updates } : node));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (nodes.length === 0) {
      toast({
        title: 'Atenção',
        description: 'Adicione pelo menos um conceito ao mapa.',
        variant: 'destructive'
      });
      return;
    }

    setLoading(true);
    
    // Mock save
    setTimeout(() => {
      toast({
        title: 'Mapa criado!',
        description: 'Seu mapa mental foi salvo com sucesso.'
      });
      navigate('/mind-maps');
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
                onClick={() => navigate('/mind-maps')}
                className="text-gray-400 hover:text-white"
              >
                <ArrowLeft className="w-5 h-5" />
              </Button>
              <div>
                <h1 className="text-3xl font-bold mb-2">Criar Mapa Mental</h1>
                <p className="text-gray-400">Organize suas ideias visualmente</p>
              </div>
            </div>
          </div>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Form */}
            <div className="lg:col-span-1">
              <div className="rounded-2xl bg-[#1a1a2e] border border-white/10 p-6 sticky top-32">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="space-y-2">
                    <Label htmlFor="title">Título do Mapa</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="bg-[#0a0a1a]/50 border-white/10 text-white"
                      placeholder="Ex: Estrutura de Dados"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description">Descrição</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="bg-[#0a0a1a]/50 border-white/10 text-white min-h-24"
                      placeholder="Breve descrição do mapa..."
                    />
                  </div>

                  <div className="border-t border-white/10 pt-6">
                    <h3 className="font-semibold mb-4">Conceitos ({nodes.length})</h3>
                    
                    <Button
                      type="button"
                      onClick={addNode}
                      variant="outline"
                      className="w-full mb-4 border-white/10 hover:bg-white/5"
                    >
                      <Plus className="w-4 h-4 mr-2" />
                      Adicionar Conceito
                    </Button>

                    <div className="space-y-2 max-h-64 overflow-y-auto">
                      {nodes.map((node) => (
                        <div
                          key={node.id}
                          className="flex items-center gap-2 p-3 rounded-lg bg-[#0a0a1a]/50 border border-white/5 hover:border-white/10 transition-colors"
                        >
                          <div
                            className="w-3 h-3 rounded-full"
                            style={{ backgroundColor: node.color }}
                          />
                          <Input
                            value={node.label}
                            onChange={(e) => updateNode(node.id, { label: e.target.value })}
                            className="flex-1 h-8 bg-transparent border-0 focus:bg-[#0a0a1a] text-sm"
                          />
                          <Button
                            type="button"
                            size="sm"
                            variant="ghost"
                            onClick={() => removeNode(node.id)}
                            className="h-8 w-8 p-0 text-gray-400 hover:text-red-400"
                          >
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </div>
                      ))}
                    </div>
                  </div>

                  <Button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] hover:opacity-90"
                  >
                    <Save className="w-4 h-4 mr-2" />
                    {loading ? 'Salvando...' : 'Salvar Mapa'}
                  </Button>
                </form>
              </div>
            </div>

            {/* Preview Canvas */}
            <div className="lg:col-span-2">
              <div className="rounded-2xl bg-[#1a1a2e] border border-white/10 p-6 h-[600px] relative overflow-hidden">
                <div className="absolute top-4 left-4 px-3 py-1.5 rounded-lg bg-[#0a0a1a]/80 backdrop-blur-sm border border-white/10 text-xs text-gray-400">
                  Prévia do Mapa
                </div>
                
                {nodes.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center">
                    <Brain className="w-16 h-16 text-gray-600 mb-4" />
                    <h3 className="text-xl font-semibold text-gray-400 mb-2">
                      Nenhum conceito adicionado
                    </h3>
                    <p className="text-gray-500">
                      Adicione conceitos para visualizar seu mapa mental
                    </p>
                  </div>
                ) : (
                  <svg className="w-full h-full">
                    {/* Connections */}
                    {nodes.map((node, index) => (
                      index < nodes.length - 1 && (
                        <line
                          key={`edge-${index}`}
                          x1={node.x}
                          y1={node.y}
                          x2={nodes[index + 1].x}
                          y2={nodes[index + 1].y}
                          stroke="rgba(255,255,255,0.1)"
                          strokeWidth="2"
                        />
                      )
                    ))}
                    
                    {/* Nodes */}
                    {nodes.map((node) => (
                      <g key={node.id}>
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r="40"
                          fill={node.color}
                          opacity="0.2"
                        />
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r="30"
                          fill={node.color}
                          opacity="0.6"
                        />
                        <text
                          x={node.x}
                          y={node.y + 5}
                          textAnchor="middle"
                          fill="white"
                          fontSize="12"
                          fontWeight="600"
                        >
                          {node.label.length > 12 ? node.label.substring(0, 10) + '...' : node.label}
                        </text>
                      </g>
                    ))}
                  </svg>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateMindMapPage;