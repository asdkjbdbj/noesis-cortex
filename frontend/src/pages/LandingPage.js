import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/ui/button';
import { Brain, Sparkles, BookOpen, Zap, Users, TrendingUp } from 'lucide-react';

const LandingPage = () => {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-[#0a0a1a] text-white overflow-hidden">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 backdrop-blur-md bg-[#0a0a1a]/80 border-b border-white/10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] flex items-center justify-center">
              <Brain className="w-6 h-6" />
            </div>
            <span className="text-2xl font-bold">Cortéx</span>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="ghost" onClick={() => navigate('/login')}>
              Login
            </Button>
            <Button 
              className="bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] hover:opacity-90"
              onClick={() => navigate('/register')}
            >
              Criar Conta
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 px-6">
        <div className="absolute inset-0 bg-gradient-to-b from-[#1a1a2e] via-[#0a0a1a] to-[#0a0a1a]"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(59,130,246,0.15),transparent_50%),radial-gradient(circle_at_70%_60%,rgba(139,92,246,0.15),transparent_50%)]"></div>
        
        <div className="container mx-auto relative z-10">
          <div className="max-w-4xl mx-auto text-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm border border-white/10 mb-8">
              <Sparkles className="w-4 h-4 text-[#06b6d4]" />
              <span className="text-sm">Interface Cortex + Atlas</span>
            </div>
            
            <h1 className="text-6xl md:text-7xl font-bold mb-6 leading-tight">
              Cortéx:
              <br />
              <span className="bg-gradient-to-r from-[#3b82f6] via-[#8b5cf6] to-[#06b6d4] bg-clip-text text-transparent">
                A Arte de Compreender
              </span>
            </h1>
            
            <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
              Transforme conhecimento em compreensão. Crie mapas mentais inteligentes e resumos personalizados para sua forma única de estudar.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg"
                className="bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] hover:opacity-90 text-lg px-8 py-6"
                onClick={() => navigate('/register')}
              >
                Começar Gratuitamente
              </Button>
              <Button 
                size="lg" 
                variant="outline"
                className="border-white/20 hover:bg-white/5 text-lg px-8 py-6"
                onClick={() => navigate('/login')}
              >
                Ver Demonstração
              </Button>
            </div>
          </div>

          {/* Glassmorphism Card */}
          <div className="mt-20 max-w-5xl mx-auto">
            <div className="relative rounded-3xl p-1 bg-gradient-to-br from-[#3b82f6]/50 via-[#8b5cf6]/50 to-[#06b6d4]/50">
              <div className="rounded-3xl bg-[#1a1a2e]/90 backdrop-blur-xl p-12">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[#3b82f6]/20 to-[#3b82f6]/5 backdrop-blur-sm border border-[#3b82f6]/30 flex items-center justify-center">
                      <Brain className="w-8 h-8 text-[#3b82f6]" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">12k+</h3>
                    <p className="text-gray-400">Mapas Criados</p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[#8b5cf6]/20 to-[#8b5cf6]/5 backdrop-blur-sm border border-[#8b5cf6]/30 flex items-center justify-center">
                      <Sparkles className="w-8 h-8 text-[#8b5cf6]" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">50k+</h3>
                    <p className="text-gray-400">Resumos Gerados</p>
                  </div>
                  <div className="text-center">
                    <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-[#06b6d4]/20 to-[#06b6d4]/5 backdrop-blur-sm border border-[#06b6d4]/30 flex items-center justify-center">
                      <Users className="w-8 h-8 text-[#06b6d4]" />
                    </div>
                    <h3 className="text-2xl font-bold mb-2">5k+</h3>
                    <p className="text-gray-400">Estudantes Ativos</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - Cortéx */}
      <section className="py-20 px-6 relative">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">Cortéx</h2>
            <p className="text-xl text-gray-400">Inteligência no Processamento de Conteúdo</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="group">
              <div className="h-full rounded-2xl bg-gradient-to-br from-[#1a1a2e] to-[#0a0a1a] border border-white/10 p-8 hover:border-[#3b82f6]/50 transition-all duration-300">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#3b82f6]/20 to-[#3b82f6]/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <BookOpen className="w-7 h-7 text-[#3b82f6]" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Resumos Inteligentes</h3>
                <p className="text-gray-400 leading-relaxed">
                  Combine qualquer material em resumos claros e objetivos, mantendo os pontos essenciais.
                </p>
              </div>
            </div>

            <div className="group">
              <div className="h-full rounded-2xl bg-gradient-to-br from-[#1a1a2e] to-[#0a0a1a] border border-white/10 p-8 hover:border-[#8b5cf6]/50 transition-all duration-300">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#8b5cf6]/20 to-[#8b5cf6]/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Brain className="w-7 h-7 text-[#8b5cf6]" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Mapas Mentais Automáticos</h3>
                <p className="text-gray-400 leading-relaxed">
                  Visualize conexões entre conceitos com mapas mentais gerados automaticamente pela IA.
                </p>
              </div>
            </div>

            <div className="group">
              <div className="h-full rounded-2xl bg-gradient-to-br from-[#1a1a2e] to-[#0a0a1a] border border-white/10 p-8 hover:border-[#06b6d4]/50 transition-all duration-300">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#06b6d4]/20 to-[#06b6d4]/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Zap className="w-7 h-7 text-[#06b6d4]" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Transcrição de Vídeos</h3>
                <p className="text-gray-400 leading-relaxed">
                  Transforme aulas em vídeo em textos estruturados e pesquisáveis automaticamente.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section - Atlas */}
      <section className="py-20 px-6 relative">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-bold mb-4">Atlas</h2>
            <p className="text-xl text-gray-400">Organize e Gerencie Seu Aprendizado</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            <div className="group">
              <div className="h-full rounded-2xl bg-gradient-to-br from-[#1a1a2e] to-[#0a0a1a] border border-white/10 p-8 hover:border-[#ec4899]/50 transition-all duration-300">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#ec4899]/20 to-[#ec4899]/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Brain className="w-7 h-7 text-[#ec4899]" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Agenda Inteligente</h3>
                <p className="text-gray-400 leading-relaxed">
                  Planeje seus estudos com uma agenda que se adapta ao seu ritmo e prioridades.
                </p>
              </div>
            </div>

            <div className="group">
              <div className="h-full rounded-2xl bg-gradient-to-br from-[#1a1a2e] to-[#0a0a1a] border border-white/10 p-8 hover:border-[#3b82f6]/50 transition-all duration-300">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#3b82f6]/20 to-[#3b82f6]/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Sparkles className="w-7 h-7 text-[#3b82f6]" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Rotinas Personalizadas</h3>
                <p className="text-gray-400 leading-relaxed">
                  Crie sequências rotinas de estudo otimizadas para máxima retenção e produtividade.
                </p>
              </div>
            </div>

            <div className="group">
              <div className="h-full rounded-2xl bg-gradient-to-br from-[#1a1a2e] to-[#0a0a1a] border border-white/10 p-8 hover:border-[#06b6d4]/50 transition-all duration-300">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#06b6d4]/20 to-[#06b6d4]/5 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <TrendingUp className="w-7 h-7 text-[#06b6d4]" />
                </div>
                <h3 className="text-2xl font-bold mb-4">Acompanhamento de Progresso</h3>
                <p className="text-gray-400 leading-relaxed">
                  Visualize sua evolução com métricas e insights sobre seu desempenho ao longo do tempo.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* O Poder da Neura Section */}
      <section className="py-20 px-6 relative">
        <div className="container mx-auto max-w-5xl">
          <div className="rounded-3xl bg-gradient-to-br from-[#1a1a2e] to-[#0a0a1a] border border-white/10 p-12 md:p-16 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-br from-[#3b82f6]/20 to-transparent rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-br from-[#8b5cf6]/20 to-transparent rounded-full blur-3xl"></div>
            
            <div className="relative z-10">
              <div className="w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-br from-[#3b82f6] to-[#8b5cf6] flex items-center justify-center">
                <Brain className="w-10 h-10" />
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-center mb-6">
                O Poder da Neura
              </h2>
              <p className="text-xl text-center text-gray-400 mb-8">
                Seu Assistente Cognitivo Pessoal
              </p>
              <p className="text-lg text-gray-300 text-center max-w-3xl mx-auto leading-relaxed mb-8">
                Neura é a inteligência artificial que une Cortéx e Atlas, compreendendo seu estilo de aprendizado. Ela não apenas organiza, ela compreende suas necessidades e personaliza cada interação para maximizar seu potencial.
              </p>
              <div className="flex justify-center">
                <Button 
                  size="lg"
                  className="bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] hover:opacity-90"
                  onClick={() => navigate('/register')}
                >
                  Descubra a Neura
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Final */}
      <section className="py-24 px-6 relative">
        <div className="container mx-auto text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Pronto para Transformar
            <br />
            <span className="bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] bg-clip-text text-transparent">
              Seu Aprendizado?
            </span>
          </h2>
          <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto">
            Junte-se a milhares de estudantes que já descobriram a arte de compreender.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button 
              size="lg"
              className="bg-gradient-to-r from-[#3b82f6] to-[#8b5cf6] hover:opacity-90 text-lg px-8 py-6"
              onClick={() => navigate('/register')}
            >
              Começar Gratuitamente
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-white/20 hover:bg-white/5 text-lg px-8 py-6"
            >
              Ver Demonstração
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-white/10 py-12 px-6">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Noésis</h3>
              <p className="text-gray-400 text-sm">A Arte de Compreender</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Produto</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>Preços</li>
                <li>Recursos</li>
                <li>Atualizações</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Empresa</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>Sobre</li>
                <li>Blog</li>
                <li>Carreiras</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Suporte</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>FAQ</li>
                <li>Contato</li>
                <li>Privacidade</li>
              </ul>
            </div>
          </div>
          <div className="text-center text-gray-400 text-sm pt-8 border-t border-white/10">
            © 2025 Noésis. Todos os direitos reservados.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;