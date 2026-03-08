import { motion } from 'motion/react';
import { Clock, Zap, MessageCircle, ArrowRight, Layers, LayoutGrid, Grid, Hash, Repeat, Printer } from 'lucide-react';

// ============================================================================
// CONFIGURAÇÃO DE MÍDIA (GIFs e Imagens)
// ============================================================================
// Para colocar seus GIFs, basta substituir os links abaixo.
// Opção 1 (Link Externo): Faça upload no Imgur/Giphy e cole o link direto aqui (ex: "https://i.imgur.com/seu-gif.gif")
// Opção 2 (Arquivo Local): Quando for publicar o site, coloque os arquivos na pasta "public" e use o caminho (ex: "/cartelas.gif")
const MEDIA = {
  problema: "https://i.imgur.com/1MR2cCs.gif",
  cartelas: "https://i.imgur.com/FJG9Kg2.gif",
  enumerador: "https://i.imgur.com/GgFTpmn.gif",
  agrupar: "https://i.imgur.com/pKOTsi8.gif",
  organizar: "https://i.imgur.com/2mHClru.gif",
  repetir: "https://i.imgur.com/uqudl7W.gif",
};

const CorelSincLogo = () => (
  <svg viewBox="0 0 200 200" className="h-10 w-10 shrink-0" xmlns="http://www.w3.org/2000/svg">
    <circle cx="100" cy="100" r="100" fill="#F4F4F5"/>
    <defs>
      <linearGradient id="textGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#000000" />
        <stop offset="100%" stopColor="#666666" />
      </linearGradient>
    </defs>
    <text x="100" y="124" fontFamily="system-ui, -apple-system, sans-serif" fontSize="72" fontWeight="300" fill="url(#textGrad)" textAnchor="middle" letterSpacing="2">SINC</text>
    <line x1="86" y1="66" x2="114" y2="134" stroke="#FFD700" strokeWidth="3" />
  </svg>
);

export default function App() {
  const whatsappNumber = "5511999999999"; // Substitua pelo número real
  const whatsappMessage = "Olá! Tenho interesse em adquirir o plugin CorelSinc para minha gráfica.";
  const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-emerald-500/30">
      {/* Header */}
      <header className="fixed top-0 w-full z-50 bg-zinc-950/80 backdrop-blur-md border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3 font-bold text-xl tracking-tight">
            <CorelSincLogo />
            <span>CorelSinc</span>
          </div>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-[#25D366] hover:text-[#20bd5a] transition-colors flex items-center gap-2"
          >
            <MessageCircle size={16} />
            Falar no WhatsApp
          </a>
        </div>
      </header>

      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-20 px-6 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-emerald-500/10 rounded-full blur-[120px] -z-10" />
          
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-sm font-medium mb-6 border border-emerald-500/20">
                <Printer size={14} />
                O Plugin Essencial para Gráficas e Comunicação Visual
              </span>
              <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 leading-[1.1]">
                Pare de perder tempo com tarefas <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">repetitivas.</span>
              </h1>
              <p className="text-lg md:text-xl text-zinc-400 mb-10 max-w-2xl mx-auto leading-relaxed">
                Automatize processos complexos, reduza cliques e entregue seus projetos no CorelDRAW até 3x mais rápido.
              </p>
              
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <a
                  href="#demonstracao"
                  className="px-8 py-4 rounded-full bg-white text-zinc-950 font-semibold hover:bg-zinc-200 transition-colors flex items-center gap-2 w-full sm:w-auto justify-center"
                >
                  Ver as macros em ação
                  <ArrowRight size={18} />
                </a>
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-8 py-4 rounded-full bg-emerald-500/10 text-emerald-400 font-semibold hover:bg-emerald-500/20 transition-colors border border-emerald-500/20 flex items-center gap-2 w-full sm:w-auto justify-center"
                >
                  <MessageCircle size={18} />
                  Fale com um consultor
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Problem Section */}
        <section className="py-24 px-6 bg-zinc-900/50 border-y border-white/5">
          <div className="max-w-7xl mx-auto">
            <div className="grid md:grid-cols-2 gap-16 items-center">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
              >
                <h2 className="text-3xl md:text-4xl font-bold mb-6">
                  A rotina na comunicação visual exige agilidade.
                </h2>
                <p className="text-zinc-400 text-lg mb-8 leading-relaxed">
                  Na pré-impressão, cada minuto conta. Montar cartelas de adesivos, numerar ingressos ou organizar dezenas de objetos para corte manualmente consome o lucro da sua gráfica e esgota sua equipe.
                </p>
                
                <ul className="space-y-4">
                  {[
                    "Horas perdidas montando cartelas e gabaritos",
                    "Erros de digitação em numerações sequenciais",
                    "Esforço manual excessivo para agrupar e organizar cortes"
                  ].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 text-zinc-300">
                      <div className="w-6 h-6 rounded-full bg-red-500/10 flex items-center justify-center shrink-0">
                        <div className="w-2 h-2 rounded-full bg-red-500" />
                      </div>
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
              
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className="relative aspect-square md:aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-zinc-900 flex items-center justify-center group"
              >
                <div 
                  className="absolute inset-0 bg-cover bg-center opacity-40 mix-blend-luminosity group-hover:opacity-50 transition-opacity" 
                  style={{ backgroundImage: `url(${MEDIA.problema})` }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/50 to-transparent" />
                
                <div className="relative z-10 text-center p-8">
                  <Clock size={48} className="mx-auto mb-4 text-red-400 opacity-80" />
                  <p className="text-xl font-medium text-white/90">O tempo de máquina parada custa caro.</p>
                </div>
              </motion.div>
            </div>
          </div>
        </section>

        {/* Solution & Demos Section */}
        <section id="demonstracao" className="py-24 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center max-w-3xl mx-auto mb-20">
              <h2 className="text-3xl md:text-5xl font-bold mb-6">
                5 Macros poderosas para acelerar sua produção.
              </h2>
              <p className="text-lg text-zinc-400">
                O CorelSinc foi desenvolvido especificamente para resolver os gargalos da comunicação visual.
              </p>
            </div>

            <div className="space-y-24">
              {/* Feature 1: Cartelas */}
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="order-2 md:order-1"
                >
                  <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center mb-6 border border-emerald-500/20">
                    <Grid className="text-emerald-400" size={24} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Cartelas</h3>
                  <p className="text-zinc-400 text-lg mb-6 leading-relaxed">
                    Gera cartelas com linhas e colunas de todos os objetos selecionados. A montagem de adesivos e etiquetas nunca foi tão rápida.
                  </p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="order-1 md:order-2 relative aspect-video rounded-2xl overflow-hidden border border-white/10 bg-zinc-900 group"
                >
                  <img 
                    src={MEDIA.cartelas} 
                    alt="Demonstração Cartelas" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              </div>

              {/* Feature 2: Enumerador */}
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 bg-zinc-900 group"
                >
                  <img 
                    src={MEDIA.enumerador} 
                    alt="Demonstração Enumerador" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center mb-6 border border-cyan-500/20">
                    <Hash className="text-cyan-400" size={24} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Enumerador</h3>
                  <p className="text-zinc-400 text-lg mb-6 leading-relaxed">
                    Gera sequências numéricas preservando o fundo e fazendo a contagem em novos objetos. Ideal para ingressos e rifas.
                  </p>
                </motion.div>
              </div>

              {/* Feature 3: Agrupar Individual */}
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="order-2 md:order-1"
                >
                  <div className="w-12 h-12 rounded-xl bg-purple-500/10 flex items-center justify-center mb-6 border border-purple-500/20">
                    <Layers className="text-purple-400" size={24} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Agrupar Individual</h3>
                  <p className="text-zinc-400 text-lg mb-6 leading-relaxed">
                    Selecione vários objetos e agrupe individualmente todos que estiverem sobrepostos. Essencial para arquivos de corte.
                  </p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="order-1 md:order-2 relative aspect-video rounded-2xl overflow-hidden border border-white/10 bg-zinc-900 group"
                >
                  <img 
                    src={MEDIA.agrupar} 
                    alt="Demonstração Agrupar" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              </div>

              {/* Feature 4: Organizar */}
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 bg-zinc-900 group"
                >
                  <img 
                    src={MEDIA.organizar} 
                    alt="Demonstração Organizar" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                >
                  <div className="w-12 h-12 rounded-xl bg-blue-500/10 flex items-center justify-center mb-6 border border-blue-500/20">
                    <LayoutGrid className="text-blue-400" size={24} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Organizar</h3>
                  <p className="text-zinc-400 text-lg mb-6 leading-relaxed">
                    Distribui os objetos selecionados de forma alinhada. Chega de guias manuais para organizar sua área de trabalho.
                  </p>
                </motion.div>
              </div>

              {/* Feature 5: Repetir em Massa */}
              <div className="grid md:grid-cols-2 gap-12 items-center">
                <motion.div
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className="order-2 md:order-1"
                >
                  <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center mb-6 border border-orange-500/20">
                    <Repeat className="text-orange-400" size={24} />
                  </div>
                  <h3 className="text-2xl font-bold mb-4">Repetir em Massa</h3>
                  <p className="text-zinc-400 text-lg mb-6 leading-relaxed">
                    Repete a última ação em vários objetos individualmente. Multiplique sua produtividade em tarefas repetitivas.
                  </p>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="order-1 md:order-2 relative aspect-video rounded-2xl overflow-hidden border border-white/10 bg-zinc-900 group"
                >
                  <img 
                    src={MEDIA.repetir} 
                    alt="Demonstração Repetir" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              </div>
            </div>

            {/* More Macros Indicator */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="mt-24 text-center p-12 rounded-3xl bg-zinc-900/30 border border-white/5 relative overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-b from-transparent to-zinc-900/50" />
              <div className="relative z-10">
                <h3 className="text-2xl md:text-3xl font-bold mb-4">E muito mais...</h3>
                <p className="text-zinc-400 text-lg max-w-2xl mx-auto">
                  Estas são apenas 5 das diversas macros disponíveis no CorelSinc. Temos um pacote completo de ferramentas projetadas para resolver todos os gargalos da sua gráfica.
                </p>
              </div>
            </motion.div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-24 px-6 relative overflow-hidden">
          <div className="absolute inset-0 bg-emerald-500/5" />
          <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[1px] bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent" />
          
          <div className="max-w-3xl mx-auto text-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                Pronto para acelerar sua gráfica?
              </h2>
              <p className="text-xl text-zinc-400 mb-10">
                Adquira o CorelSinc agora e comece a economizar horas de trabalho todos os dias. Suporte direto e instalação simplificada.
              </p>
              
              <div className="p-8 rounded-3xl bg-zinc-900/80 border border-white/10 backdrop-blur-sm max-w-md mx-auto">
                <div className="w-16 h-16 rounded-2xl bg-[#25D366]/10 flex items-center justify-center mx-auto mb-6">
                  <MessageCircle size={32} className="text-[#25D366]" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Quero otimizar minha gráfica!</h3>
                <p className="text-zinc-400 mb-8 text-sm">
                  Fale agora com um consultor e entenda como impulsionar a produção de sua gráfica.
                </p>
                
                <a
                  href={whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-4 rounded-xl bg-[#25D366] text-white font-bold hover:bg-[#20bd5a] transition-colors flex items-center justify-center gap-2 shadow-lg shadow-[#25D366]/20"
                >
                  <MessageCircle size={20} />
                  Fale com um consultor
                </a>
                <p className="mt-4 text-xs text-zinc-500">
                  Você será redirecionado para o WhatsApp.
                </p>
              </div>
            </motion.div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="py-8 text-center text-zinc-600 text-sm border-t border-white/5">
        <p>© {new Date().getFullYear()} CorelSinc. Todos os direitos reservados.</p>
        <p className="mt-2 text-xs">CorelDRAW é uma marca registrada da Corel Corporation.</p>
      </footer>
    </div>
  );
}
