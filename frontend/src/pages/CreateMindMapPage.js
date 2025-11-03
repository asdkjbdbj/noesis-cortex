import React, { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Brain, Plus, Trash2, Save, ArrowLeft, Move, Wand2, Link as LinkIcon } from 'lucide-react';
import { useToast } from '../hooks/use-toast';
import Sidebar from '../components/Sidebar';

const CreateMindMapPage = () => {
  const navigate = useNavigate();
  const { toast } = useToast();
  const [loading, setLoading] = useState(false);
  const [aiGenerating, setAiGenerating] = useState(false);
  const canvasRef = useRef(null);
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    topic: ''
  });
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);
  const [selectedNode, setSelectedNode] = useState(null);
  const [draggedNode, setDraggedNode] = useState(null);
  const [connectionMode, setConnectionMode] = useState(false);
  const [connectionStart, setConnectionStart] = useState(null);

  const colors = ['#3b82f6', '#8b5cf6', '#06b6d4', '#ec4899', '#f59e0b', '#10b981'];

  const generateAIMindMap = async () => {
    if (!formData.topic.trim()) {
      toast({
        title: 'Atenção',
        description: 'Digite um tópico para gerar o mapa mental.',
        variant: 'destructive'
      });
      return;
    }

    setAiGenerating(true);

    // Simular geração de IA
    setTimeout(() => {
      const topic = formData.topic;
      const aiNodes = [
        { id: 'n1', label: topic, x: 400, y: 100, color: '#3b82f6', size: 50 },
        { id: 'n2', label: 'Conceito 1', x: 200, y: 250, color: '#8b5cf6', size: 40 },
        { id: 'n3', label: 'Conceito 2', x: 400, y: 250, color: '#06b6d4', size: 40 },
        { id: 'n4', label: 'Conceito 3', x: 600, y: 250, color: '#ec4899', size: 40 },
        { id: 'n5', label: 'Detalhe 1.1', x: 100, y: 400, color: '#f59e0b', size: 30 },
        { id: 'n6', label: 'Detalhe 1.2', x: 250, y: 400, color: '#10b981', size: 30 },
        { id: 'n7', label: 'Detalhe 2.1', x: 400, y: 400, color: '#f59e0b', size: 30 },
        { id: 'n8', label: 'Detalhe 3.1', x: 600, y: 400, color: '#10b981', size: 30 }
      ];

      const aiEdges = [
        { from: 'n1', to: 'n2' },
        { from: 'n1', to: 'n3' },
        { from: 'n1', to: 'n4' },
        { from: 'n2', to: 'n5' },
        { from: 'n2', to: 'n6' },
        { from: 'n3', to: 'n7' },
        { from: 'n4', to: 'n8' }
      ];

      setNodes(aiNodes);
      setEdges(aiEdges);
      setFormData({ ...formData, title: topic });

      toast({
        title: 'Mapa gerado!',
        description: 'A IA criou um mapa mental para seu tópico.'
      });
      setAiGenerating(false);
    }, 2500);
  };

  const addNode = () => {
    const newNode = {
      id: `n${Date.now()}`,
      label: 'Novo Conceito',
      x: 250 + Math.random() * 300,
      y: 150 + Math.random() * 250,
      color: colors[Math.floor(Math.random() * colors.length)],
      size: 40
    };
    setNodes([...nodes, newNode]);
  };

  const removeNode = (id) => {
    setNodes(nodes.filter(node => node.id !== id));
    setEdges(edges.filter(edge => edge.from !== id && edge.to !== id));
    if (selectedNode?.id === id) {
      setSelectedNode(null);
    }
  };

  const updateNode = (id, updates) => {
    setNodes(nodes.map(node => node.id === id ? { ...node, ...updates } : node));
    if (selectedNode?.id === id) {
      setSelectedNode({ ...selectedNode, ...updates });
    }
  };

  const handleNodeDragStart = (e, node) => {
    setDraggedNode(node);
  };

  const handleCanvasMouseMove = (e) => {
    if (!draggedNode || !canvasRef.current) return;

    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    updateNode(draggedNode.id, { x, y });
  };

  const handleCanvasMouseUp = () => {
    setDraggedNode(null);
  };

  const toggleConnectionMode = () => {
    setConnectionMode(!connectionMode);
    setConnectionStart(null);
  };

  const handleNodeClick = (node) => {
    if (connectionMode) {
      if (!connectionStart) {
        setConnectionStart(node);
      } else if (connectionStart.id !== node.id) {
        const edgeExists = edges.some(
          e => (e.from === connectionStart.id && e.to === node.id) ||
               (e.from === node.id && e.to === connectionStart.id)
        );
        if (!edgeExists) {
          setEdges([...edges, { from: connectionStart.id, to: node.id }]);
        }
        setConnectionStart(null);
      }
    } else {
      setSelectedNode(node);
    }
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
                  <h1 className="text-3xl font-bold mb-2">Criar Mapa Mental</h1>
                  <p className="text-gray-400">Organize suas ideias visualmente</p>
                </div>
              </div>
              <Button
                onClick={handleSubmit}
                disabled={loading || nodes.length === 0}
                className="bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] hover:opacity-90"
              >
                <Save className="w-4 h-4 mr-2" />
                {loading ? 'Salvando...' : 'Salvar Mapa'}
              </Button>
            </div>
          </div>
        </div>

        <div className="p-8">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Sidebar */}
            <div className="lg:col-span-1 space-y-6">
              {/* AI Generator */}
              <div className="rounded-2xl bg-gradient-to-br from-[#1a1a2e] to-[#0a0a1a] border border-[#8b5cf6]/30 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <Wand2 className="w-5 h-5 text-[#8b5cf6]" />
                  <h3 className="font-semibold">Gerar com IA</h3>
                </div>
                <div className="space-y-3">
                  <Input
                    placeholder="Ex: Fotossíntese"
                    value={formData.topic}
                    onChange={(e) => setFormData({ ...formData, topic: e.target.value })}
                    className="bg-[#0a0a1a]/50 border-white/10 text-white"
                  />
                  <Button
                    onClick={generateAIMindMap}
                    disabled={aiGenerating}
                    className="w-full bg-gradient-to-r from-[#8b5cf6] to-[#06b6d4] hover:opacity-90"
                    size="sm"
                  >
                    {aiGenerating ? 'Gerando...' : 'Gerar Mapa'}
                  </Button>
                </div>
              </div>

              {/* Basic Info */}
              <div className="rounded-2xl bg-[#1a1a2e] border border-white/10 p-6">
                <h3 className="font-semibold mb-4">Informações</h3>
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="title" className="text-sm">Título</Label>
                    <Input
                      id="title"
                      value={formData.title}
                      onChange={(e) => setFormData({ ...formData, title: e.target.value })}
                      className="bg-[#0a0a1a]/50 border-white/10 text-white text-sm"
                      placeholder="Nome do mapa"
                      required
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="description" className="text-sm">Descrição</Label>
                    <Textarea
                      id="description"
                      value={formData.description}
                      onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                      className="bg-[#0a0a1a]/50 border-white/10 text-white min-h-20 text-sm"
                      placeholder="Breve descrição..."
                    />
                  </div>
                </div>
              </div>

              {/* Tools */}
              <div className="rounded-2xl bg-[#1a1a2e] border border-white/10 p-6">
                <h3 className="font-semibold mb-4">Ferramentas</h3>
                <div className="space-y-2">
                  <Button
                    onClick={addNode}
                    variant="outline"
                    size="sm"
                    className="w-full justify-start border-white/10 hover:bg-white/5"
                  >
                    <Plus className="w-4 h-4 mr-2" />
                    Adicionar Nó
                  </Button>
                  <Button
                    onClick={toggleConnectionMode}
                    variant={connectionMode ? "default" : "outline"}
                    size="sm"
                    className={`w-full justify-start ${
                      connectionMode 
                        ? 'bg-[#3b82f6] hover:bg-[#3b82f6]/90' 
                        : 'border-white/10 hover:bg-white/5'
                    }`}
                  >
                    <LinkIcon className="w-4 h-4 mr-2" />
                    {connectionMode ? 'Conectando...' : 'Conectar Nós'}
                  </Button>
                </div>
                <p className="text-xs text-gray-400 mt-3">
                  {connectionMode 
                    ? 'Clique em dois nós para conectá-los' 
                    : 'Arraste os nós para reposicioná-los'}
                </p>
              </div>

              {/* Node List */}
              {nodes.length > 0 && (
                <div className="rounded-2xl bg-[#1a1a2e] border border-white/10 p-6">
                  <h3 className="font-semibold mb-4">Conceitos ({nodes.length})</h3>
                  <div className="space-y-2 max-h-64 overflow-y-auto">
                    {nodes.map((node) => (
                      <div
                        key={node.id}
                        className={`flex items-center gap-2 p-2 rounded-lg border transition-all ${
                          selectedNode?.id === node.id
                            ? 'bg-[#0a0a1a] border-white/20'
                            : 'bg-[#0a0a1a]/30 border-white/5 hover:border-white/10'
                        }`}
                        onClick={() => setSelectedNode(node)}
                      >
                        <div
                          className="w-3 h-3 rounded-full flex-shrink-0"
                          style={{ backgroundColor: node.color }}
                        />
                        <Input
                          value={node.label}
                          onChange={(e) => updateNode(node.id, { label: e.target.value })}
                          onClick={(e) => e.stopPropagation()}
                          className="flex-1 h-7 bg-transparent border-0 text-xs px-1"
                        />
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={(e) => {
                            e.stopPropagation();
                            removeNode(node.id);
                          }}
                          className="h-7 w-7 p-0 text-gray-400 hover:text-red-400"
                        >
                          <Trash2 className="w-3 h-3" />
                        </Button>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Canvas */}
            <div className="lg:col-span-3">
              <div 
                ref={canvasRef}
                className="rounded-2xl bg-[#1a1a2e] border border-white/10 h-[700px] relative overflow-hidden cursor-move"
                onMouseMove={handleCanvasMouseMove}
                onMouseUp={handleCanvasMouseUp}
              >
                {nodes.length === 0 ? (
                  <div className="flex flex-col items-center justify-center h-full text-center">
                    <Brain className="w-16 h-16 text-gray-600 mb-4" />
                    <h3 className="text-xl font-semibold text-gray-400 mb-2">
                      Comece seu mapa mental
                    </h3>
                    <p className="text-gray-500 mb-6">
                      Gere com IA ou adicione nós manualmente
                    </p>
                    <div className="flex gap-3">
                      <Button
                        onClick={addNode}
                        variant="outline"
                        size="sm"
                        className="border-white/10 hover:bg-white/5"
                      >
                        <Plus className="w-4 h-4 mr-2" />
                        Adicionar Nó
                      </Button>
                    </div>
                  </div>
                ) : (
                  <svg className="w-full h-full">
                    {/* Draw edges */}
                    {edges.map((edge, index) => {
                      const fromNode = nodes.find(n => n.id === edge.from);
                      const toNode = nodes.find(n => n.id === edge.to);
                      if (!fromNode || !toNode) return null;
                      return (
                        <g key={`edge-${index}`}>
                          <line
                            x1={fromNode.x}
                            y1={fromNode.y}
                            x2={toNode.x}
                            y2={toNode.y}
                            stroke="rgba(255,255,255,0.2)"
                            strokeWidth="2"
                          />
                        </g>
                      );
                    })}

                    {/* Connection preview */}
                    {connectionStart && (
                      <circle
                        cx={connectionStart.x}
                        cy={connectionStart.y}
                        r={connectionStart.size + 5}
                        fill="none"
                        stroke="#3b82f6"
                        strokeWidth="2"
                        strokeDasharray="5,5"
                      />
                    )}
                    
                    {/* Draw nodes */}
                    {nodes.map((node) => (
                      <g 
                        key={node.id}
                        onMouseDown={(e) => {
                          e.stopPropagation();
                          if (!connectionMode) {
                            handleNodeDragStart(e, node);
                          }
                        }}
                        onClick={(e) => {
                          e.stopPropagation();
                          handleNodeClick(node);
                        }}
                        className="cursor-pointer"
                      >
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={node.size + 10}
                          fill={node.color}
                          opacity="0.1"
                        />
                        <circle
                          cx={node.x}
                          cy={node.y}
                          r={node.size}
                          fill={node.color}
                          opacity="0.8"
                          className="hover:opacity-100 transition-opacity"
                        />
                        {selectedNode?.id === node.id && (
                          <circle
                            cx={node.x}
                            cy={node.y}
                            r={node.size + 5}
                            fill="none"
                            stroke="white"
                            strokeWidth="2"
                          />
                        )}
                        <text
                          x={node.x}
                          y={node.y + 5}
                          textAnchor="middle"
                          fill="white"
                          fontSize={node.size > 40 ? "14" : "12"}
                          fontWeight="600"
                          className="pointer-events-none select-none"
                        >
                          {node.label.length > 12 ? node.label.substring(0, 10) + '...' : node.label}
                        </text>
                      </g>
                    ))}
                  </svg>
                )}
              </div>

              {/* Stats */}
              {nodes.length > 0 && (
                <div className="mt-4 flex items-center justify-center gap-6 text-sm text-gray-400">
                  <span>{nodes.length} nós</span>
                  <span>•</span>
                  <span>{edges.length} conexões</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CreateMindMapPage;