import { useEffect, useState } from 'react';
import { Shield, Camera, Bell, Phone, Zap, Lock, Settings, CheckCircle, MapPin, Mail, ChevronRight, Eye, Wifi, Home } from 'lucide-react';

function App() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const whatsappNumber = '5561996418593';
  const whatsappMessage = encodeURIComponent('Olá! Gostaria de solicitar um orçamento para segurança eletrônica.');
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;

  return (
    <div className="min-h-screen bg-white">
      <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-lg' : 'bg-white/95 backdrop-blur-sm'}`}>
        <nav className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <img
              src="https://i.ibb.co/0pwNcW3Y/Logo.webp"
              alt="ETEL Telecomunicações"
              className="h-12 md:h-14"
            />
            <div className="hidden md:flex items-center gap-8">
              <a href="#sobre" className="text-[#2e406e] hover:text-[#4b6eac] transition-colors font-medium">Sobre</a>
              <a href="#servicos" className="text-[#2e406e] hover:text-[#4b6eac] transition-colors font-medium">Serviços</a>
              <a href="#contato" className="text-[#2e406e] hover:text-[#4b6eac] transition-colors font-medium">Contato</a>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-gradient-to-r from-[#2e406e] to-[#4b6eac] text-white px-6 py-2.5 rounded-full hover:shadow-xl hover:scale-105 transition-all duration-300 font-medium"
              >
                Solicitar Orçamento
              </a>
            </div>
            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="md:hidden bg-gradient-to-r from-[#2e406e] to-[#4b6eac] text-white px-4 py-2 rounded-full text-sm font-medium"
            >
              Orçamento
            </a>
          </div>
        </nav>
      </header>

      <section className="relative pt-32 pb-24 md:pt-40 md:pb-32 overflow-hidden min-h-[90vh] flex items-center">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-br from-[#1a2744] via-[#2e406e] to-[#0f1729] opacity-95"></div>
          <img
            src="https://i.ibb.co/rK0hs4Cc/imagem-principal.webp"
            alt="Painel de controle de segurança eletrônica com monitoramento de câmeras CFTV e sistema de alarme inteligente"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-br from-[#1a2744]/90 via-[#2e406e]/85 to-[#0f1729]/90"></div>

          <div className="absolute top-0 left-0 w-full h-full">
            <div className="absolute top-20 left-10 w-72 h-72 bg-[#659fd5] rounded-full blur-3xl opacity-20 animate-pulse"></div>
            <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#4b6eac] rounded-full blur-3xl opacity-20 animate-pulse" style={{ animationDelay: '1s' }}></div>
            <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-[#659fd5] rounded-full blur-3xl opacity-10"></div>
          </div>

          <div className="absolute inset-0 opacity-5">
            <div className="absolute inset-0" style={{
              backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px),
                               repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(255,255,255,0.1) 2px, rgba(255,255,255,0.1) 4px)`
            }}></div>
          </div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-left">
              <div className="inline-block mb-6 px-6 py-3 bg-white/10 backdrop-blur-sm rounded-full border border-white/20">
                <span className="text-white/90 text-sm font-semibold tracking-wider uppercase">Tecnologia de Ponta</span>
              </div>

              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight tracking-tight">
                SEGURANÇA<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#659fd5] to-[#4b6eac]">
                  INTELIGENTE
                </span>
              </h1>

              <p className="text-xl md:text-2xl text-white/90 mb-10 leading-relaxed max-w-2xl">
                Soluções completas em alarmes, câmeras, cercas elétricas e automação para residências, condomínios e empresas.
              </p>

              <div className="flex flex-col sm:flex-row gap-4">
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group bg-gradient-to-r from-[#659fd5] to-[#4b6eac] text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl hover:shadow-[#4b6eac]/50 hover:scale-105 transition-all duration-300 flex items-center justify-center gap-2"
                >
                  Solicitar Orçamento
                  <ChevronRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </a>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/10 backdrop-blur-sm border-2 border-white/30 text-white px-8 py-4 rounded-full font-bold text-lg hover:bg-white hover:text-[#2e406e] transition-all duration-300 flex items-center justify-center gap-2"
                >
                  <Phone className="w-5 h-5" />
                  WhatsApp
                </a>
              </div>

              <div className="grid grid-cols-3 gap-6 mt-12 max-w-md">
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-white mb-1">24/7</div>
                  <div className="text-white/70 text-sm">Suporte</div>
                </div>
                <div className="text-center border-l border-r border-white/20">
                  <div className="text-3xl md:text-4xl font-bold text-white mb-1">100+</div>
                  <div className="text-white/70 text-sm">Clientes</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl md:text-4xl font-bold text-white mb-1">15+</div>
                  <div className="text-white/70 text-sm">Anos</div>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-[#659fd5]/30 to-[#4b6eac]/30 rounded-3xl blur-3xl"></div>
              <div className="relative">
                <img
                  src="https://i.ibb.co/rK0hs4Cc/imagem-principal.webp"
                  alt="Solução profissional de segurança eletrônica com tecnologia inteligente para proteção 24h"
                  className="rounded-2xl shadow-2xl"
                />

                <div className="absolute -bottom-6 -left-6 bg-white rounded-xl md:rounded-2xl p-3 md:p-6 shadow-2xl max-w-[200px] md:max-w-xs">
                  <div className="flex items-center gap-2 md:gap-4">
                    <div className="w-8 h-8 md:w-12 md:h-12 bg-gradient-to-br from-green-400 to-green-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <Eye className="w-4 h-4 md:w-6 md:h-6 text-white" />
                    </div>
                    <div>
                      <div className="text-xs md:text-sm text-gray-600">Status do Sistema</div>
                      <div className="text-sm md:text-lg font-bold text-gray-900">Totalmente Protegido</div>
                    </div>
                  </div>
                </div>

                <div className="absolute -top-6 -right-6 bg-white rounded-2xl p-4 shadow-2xl">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-gradient-to-br from-[#2e406e] to-[#4b6eac] rounded-full flex items-center justify-center">
                      <Shield className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="text-xs text-gray-600">Câmeras Ativas</div>
                      <div className="text-xl font-bold text-gray-900">24</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 bg-white relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-5xl mx-auto">
            <div className="flex flex-col items-center justify-center p-6 bg-gradient-to-br from-gray-50 to-white rounded-2xl hover:shadow-lg transition-shadow">
              <Camera className="w-12 h-12 text-[#4b6eac] mb-3" />
              <div className="text-2xl font-bold text-gray-900 mb-1">CFTV</div>
              <div className="text-sm text-gray-600 text-center">Monitoramento</div>
            </div>

            <div className="flex flex-col items-center justify-center p-6 bg-gradient-to-br from-gray-50 to-white rounded-2xl hover:shadow-lg transition-shadow">
              <Shield className="w-12 h-12 text-[#4b6eac] mb-3" />
              <div className="text-2xl font-bold text-gray-900 mb-1">Alarmes</div>
              <div className="text-sm text-gray-600 text-center">Proteção Total</div>
            </div>

            <div className="flex flex-col items-center justify-center p-6 bg-gradient-to-br from-gray-50 to-white rounded-2xl hover:shadow-lg transition-shadow">
              <Zap className="w-12 h-12 text-[#4b6eac] mb-3" />
              <div className="text-2xl font-bold text-gray-900 mb-1">Cercas</div>
              <div className="text-sm text-gray-600 text-center">Elétricas</div>
            </div>

            <div className="flex flex-col items-center justify-center p-6 bg-gradient-to-br from-gray-50 to-white rounded-2xl hover:shadow-lg transition-shadow">
              <Lock className="w-12 h-12 text-[#4b6eac] mb-3" />
              <div className="text-2xl font-bold text-gray-900 mb-1">Automação</div>
              <div className="text-sm text-gray-600 text-center">Inteligente</div>
            </div>
          </div>
        </div>
      </section>

      <section id="sobre" className="py-20 md:py-28 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
            <div className="relative order-2 md:order-1">
              <div className="absolute -inset-4 bg-gradient-to-br from-[#2e406e]/20 to-[#659fd5]/20 rounded-3xl blur-2xl"></div>
              <div className="relative grid grid-cols-2 gap-4">
                <img
                  src="https://i.ibb.co/4Z3txhTZ/motor-port-o.jpg"
                  alt="Sistema de alarme residencial com sensor de movimento e proteção inteligente"
                  className="rounded-2xl shadow-xl h-64 w-full object-cover"
                />
                <img
                  src="https://i.ibb.co/r2pFR4vb/camera.webp"
                  alt="Câmera de segurança CFTV de alta resolução para monitoramento 24h"
                  className="rounded-2xl shadow-xl h-64 w-full object-cover mt-8"
                />
                <img
                  src="https://images.pexels.com/photos/430208/pexels-photo-430208.jpeg"
                  alt="Central de controle e monitoramento de segurança eletrônica"
                  className="rounded-2xl shadow-xl h-64 w-full object-cover -mt-8"
                />
                <img
                  src="https://i.ibb.co/235fCjWp/central-de-alarme-ou-central-de-monitoramento-grupo-extrema-1024x683.jpg"
                  alt="Central de monitoramento profissional com sistema de alarme integrado"
                  className="rounded-2xl shadow-xl h-64 w-full object-cover"
                />
              </div>
            </div>

            <div className="order-1 md:order-2">
              <div className="inline-block mb-4 px-4 py-1.5 bg-[#659fd5]/10 rounded-full">
                <span className="text-[#2e406e] text-sm font-bold tracking-wider uppercase">Sobre Nós</span>
              </div>
              <h2 className="text-4xl md:text-5xl font-bold text-[#2e406e] mb-6">
                Experiência e confiabilidade em segurança eletrônica
              </h2>
              <p className="text-gray-700 text-lg leading-relaxed mb-6">
                A ETEL Telecomunicações atua no segmento de segurança eletrônica oferecendo soluções completas, desde a venda até a instalação e manutenção.
              </p>
              <p className="text-gray-700 text-lg leading-relaxed mb-8">
                Trabalhamos com equipamentos modernos, mão de obra especializada e contratos de manutenção para condomínios, lojas e residências, garantindo segurança, confiabilidade e tranquilidade.
              </p>

              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#2e406e] to-[#4b6eac] rounded-xl flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-900 mb-1">Profissionais Certificados</h3>
                    <p className="text-gray-600">Equipe técnica altamente qualificada</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#2e406e] to-[#4b6eac] rounded-xl flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-900 mb-1">Tecnologia de Ponta</h3>
                    <p className="text-gray-600">Equipamentos modernos e eficientes</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-gradient-to-br from-[#2e406e] to-[#4b6eac] rounded-xl flex items-center justify-center flex-shrink-0">
                    <CheckCircle className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lg text-gray-900 mb-1">Suporte Especializado</h3>
                    <p className="text-gray-600">Atendimento ágil e profissional</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="servicos" className="py-20 md:py-28 bg-white relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute inset-0" style={{
            backgroundImage: `repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(46,64,110,0.1) 2px, rgba(46,64,110,0.1) 4px),
                             repeating-linear-gradient(90deg, transparent, transparent 2px, rgba(46,64,110,0.1) 2px, rgba(46,64,110,0.1) 4px)`
          }}></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-block mb-4 px-4 py-1.5 bg-[#659fd5]/10 rounded-full">
              <span className="text-[#2e406e] text-sm font-bold tracking-wider uppercase">Nossos Serviços</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#2e406e] mb-6">
              Soluções completas em segurança eletrônica
            </h2>
            <p className="text-gray-600 text-lg">
              Oferecemos uma ampla gama de serviços para proteger seu patrimônio
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-7xl mx-auto">
            <div className="group bg-white border-2 border-gray-200 rounded-2xl p-6 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 hover:border-[#4b6eac] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#659fd5]/10 to-transparent rounded-bl-full -z-0"></div>
              <div className="w-14 h-14 bg-gradient-to-br from-[#2e406e] to-[#4b6eac] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform relative z-10">
                <Phone className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-[#2e406e] font-bold text-xl mb-2 relative z-10">Central PABX</h3>
              <p className="text-gray-600 relative z-10">Sistemas de telefonia modernos e eficientes</p>
            </div>

            <div className="group bg-white border-2 border-gray-200 rounded-2xl p-6 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 hover:border-[#4b6eac] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#659fd5]/10 to-transparent rounded-bl-full -z-0"></div>
              <div className="w-14 h-14 bg-gradient-to-br from-[#2e406e] to-[#4b6eac] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform relative z-10">
                <Camera className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-[#2e406e] font-bold text-xl mb-2 relative z-10">CFTV - DVR e Câmeras</h3>
              <p className="text-gray-600 relative z-10">Monitoramento 24h com alta resolução</p>
            </div>

            <div className="group bg-white border-2 border-gray-200 rounded-2xl p-6 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 hover:border-[#4b6eac] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#659fd5]/10 to-transparent rounded-bl-full -z-0"></div>
              <div className="w-14 h-14 bg-gradient-to-br from-[#2e406e] to-[#4b6eac] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform relative z-10">
                <Bell className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-[#2e406e] font-bold text-xl mb-2 relative z-10">Interfones e Vídeo Porteiros</h3>
              <p className="text-gray-600 relative z-10">Comunicação segura e prática</p>
            </div>

            <div className="group bg-white border-2 border-gray-200 rounded-2xl p-6 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 hover:border-[#4b6eac] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#659fd5]/10 to-transparent rounded-bl-full -z-0"></div>
              <div className="w-14 h-14 bg-gradient-to-br from-[#2e406e] to-[#4b6eac] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform relative z-10">
                <Shield className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-[#2e406e] font-bold text-xl mb-2 relative z-10">Sistemas de Alarmes</h3>
              <p className="text-gray-600 relative z-10">Proteção inteligente contra invasões</p>
            </div>

            <div className="group bg-white border-2 border-gray-200 rounded-2xl p-6 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 hover:border-[#4b6eac] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#659fd5]/10 to-transparent rounded-bl-full -z-0"></div>
              <div className="w-14 h-14 bg-gradient-to-br from-[#2e406e] to-[#4b6eac] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform relative z-10">
                <Zap className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-[#2e406e] font-bold text-xl mb-2 relative z-10">Cercas Elétricas</h3>
              <p className="text-gray-600 relative z-10">Perímetro seguro e eficaz</p>
            </div>

            <div className="group bg-white border-2 border-gray-200 rounded-2xl p-6 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 hover:border-[#4b6eac] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#659fd5]/10 to-transparent rounded-bl-full -z-0"></div>
              <div className="w-14 h-14 bg-gradient-to-br from-[#2e406e] to-[#4b6eac] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform relative z-10">
                <Lock className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-[#2e406e] font-bold text-xl mb-2 relative z-10">Automação e Motores</h3>
              <p className="text-gray-600 relative z-10">Portões automatizados e inteligentes</p>
            </div>

            <div className="group bg-white border-2 border-gray-200 rounded-2xl p-6 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 hover:border-[#4b6eac] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#659fd5]/10 to-transparent rounded-bl-full -z-0"></div>
              <div className="w-14 h-14 bg-gradient-to-br from-[#2e406e] to-[#4b6eac] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform relative z-10">
                <Settings className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-[#2e406e] font-bold text-xl mb-2 relative z-10">Manutenção Preventiva</h3>
              <p className="text-gray-600 relative z-10">Garantia de funcionamento contínuo</p>
            </div>

            <div className="group bg-white border-2 border-gray-200 rounded-2xl p-6 hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 hover:border-[#4b6eac] relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-[#659fd5]/10 to-transparent rounded-bl-full -z-0"></div>
              <div className="w-14 h-14 bg-gradient-to-br from-[#2e406e] to-[#4b6eac] rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform relative z-10">
                <Home className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-[#2e406e] font-bold text-xl mb-2 relative z-10">Condomínios e Lojas</h3>
              <p className="text-gray-600 relative z-10">Soluções personalizadas para empresas</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-gradient-to-br from-[#1a2744] via-[#2e406e] to-[#0f1729] relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-0 w-96 h-96 bg-[#659fd5] rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#4b6eac] rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        </div>

        <div className="container mx-auto px-6 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Por que escolher a ETEL?
            </h2>
            <p className="text-white/90 text-lg">
              Diferenciais que fazem toda a diferença
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 hover:scale-105">
              <CheckCircle className="w-12 h-12 text-[#659fd5] mb-4" />
              <h3 className="text-white font-bold text-xl mb-3">Mão de obra especializada</h3>
              <p className="text-white/80">Equipe técnica altamente qualificada e certificada</p>
            </div>

            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 hover:scale-105">
              <CheckCircle className="w-12 h-12 text-[#659fd5] mb-4" />
              <h3 className="text-white font-bold text-xl mb-3">Atendimento técnico profissional</h3>
              <p className="text-white/80">Suporte ágil e eficiente quando você precisa</p>
            </div>

            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 hover:scale-105">
              <CheckCircle className="w-12 h-12 text-[#659fd5] mb-4" />
              <h3 className="text-white font-bold text-xl mb-3">Contratos de manutenção</h3>
              <p className="text-white/80">Planos personalizados para sua necessidade</p>
            </div>

            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 hover:scale-105">
              <CheckCircle className="w-12 h-12 text-[#659fd5] mb-4" />
              <h3 className="text-white font-bold text-xl mb-3">Soluções personalizadas</h3>
              <p className="text-white/80">Projetos sob medida para cada cliente</p>
            </div>

            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 hover:scale-105">
              <CheckCircle className="w-12 h-12 text-[#659fd5] mb-4" />
              <h3 className="text-white font-bold text-xl mb-3">Tecnologia atualizada</h3>
              <p className="text-white/80">Equipamentos modernos e de última geração</p>
            </div>

            <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-8 hover:bg-white/20 transition-all duration-300 hover:scale-105">
              <CheckCircle className="w-12 h-12 text-[#659fd5] mb-4" />
              <h3 className="text-white font-bold text-xl mb-3">Garantia e confiança</h3>
              <p className="text-white/80">Compromisso com qualidade e resultados</p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-20 md:py-28 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto text-center bg-gradient-to-br from-[#2e406e] to-[#4b6eac] rounded-3xl p-12 md:p-16 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 w-64 h-64 bg-white rounded-full blur-3xl"></div>
            </div>

            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
                Solicite agora um orçamento sem compromisso
              </h2>
              <p className="text-white/90 text-lg md:text-xl mb-8">
                Nossa equipe está pronta para atender você e apresentar a melhor solução em segurança eletrônica
              </p>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-[#2e406e] px-8 py-4 rounded-full font-bold text-lg hover:shadow-2xl hover:scale-105 transition-all duration-300"
              >
                <Phone className="w-6 h-6" />
                Falar com um especialista
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="contato" className="py-20 md:py-28 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-block mb-4 px-4 py-1.5 bg-[#659fd5]/10 rounded-full">
              <span className="text-[#2e406e] text-sm font-bold tracking-wider uppercase">Contato</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#2e406e] mb-6">
              Entre em contato conosco
            </h2>
            <p className="text-gray-600 text-lg">
              Estamos prontos para atender você
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="bg-gray-50 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-br from-[#2e406e] to-[#4b6eac] rounded-2xl flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-[#2e406e] font-bold text-lg mb-3">Endereço</h3>
              <p className="text-gray-600 leading-relaxed">
                QR 212 Casa 15 loja 01 sala 1<br />
                Samambaia, Brasília - DF<br />
                CEP: 72316-307
              </p>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-br from-[#2e406e] to-[#4b6eac] rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Phone className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-[#2e406e] font-bold text-lg mb-3">Telefone / WhatsApp</h3>
              <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-[#4b6eac] transition-colors text-lg font-medium">
                (61) 99641-8593
              </a>
            </div>

            <div className="bg-gray-50 rounded-2xl p-8 text-center hover:shadow-lg transition-shadow">
              <div className="w-16 h-16 bg-gradient-to-br from-[#2e406e] to-[#4b6eac] rounded-2xl flex items-center justify-center mx-auto mb-4">
                <Mail className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-[#2e406e] font-bold text-lg mb-3">E-mail</h3>
              <a href="mailto:eteldf@yahoo.com.br" className="text-gray-600 hover:text-[#4b6eac] transition-colors break-all">
                eteldf@yahoo.com.br
              </a>
            </div>
          </div>
        </div>
      </section>

      <footer className="bg-[#1a2744] text-white py-12">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <img
                src="https://i.ibb.co/0pwNcW3Y/Logo.webp"
                alt="ETEL Telecomunicações"
                className="h-12 mb-4 brightness-0 invert"
              />
              <p className="text-white/70 text-sm">
                Protegendo o que importa com tecnologia e confiança
              </p>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4">Links Rápidos</h4>
              <ul className="space-y-2">
                <li><a href="#sobre" className="text-white/70 hover:text-white transition-colors">Sobre</a></li>
                <li><a href="#servicos" className="text-white/70 hover:text-white transition-colors">Serviços</a></li>
                <li><a href="#contato" className="text-white/70 hover:text-white transition-colors">Contato</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4">Contato</h4>
              <ul className="space-y-2 text-white/70 text-sm">
                <li className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>QR 212 Casa 15 loja 01 sala 1<br />Samambaia, Brasília - DF</span>
                </li>
                <li className="flex items-center gap-2">
                  <Phone className="w-4 h-4 flex-shrink-0" />
                  <a href={whatsappLink} target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">
                    (61) 99641-8593
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <Mail className="w-4 h-4 flex-shrink-0" />
                  <a href="mailto:eteldf@yahoo.com.br" className="hover:text-white transition-colors break-all">
                    eteldf@yahoo.com.br
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold text-lg mb-4">Horário de Atendimento</h4>
              <p className="text-white/70 text-sm">
                Segunda a Sexta: 8h às 18h<br />
                Sábado: 8h às 12h
              </p>
            </div>
          </div>

          <div className="border-t border-white/10 pt-8 text-center">
            <p className="text-white/70 text-sm">
              © {new Date().getFullYear()} ETEL Telecomunicações - Todos os direitos reservados
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
