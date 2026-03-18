"use client";

import { useState, useEffect } from "react";
import { NextHero } from "@/components/ui/next-hero";
import { LeadSimulation } from "@/components/ui/lead-simulation";
import { ClientsSection } from "@/components/ui/ClientsSection";
import Lenis from "lenis";

export default function LandingPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({ 
    segmento: '', 
    volume: '', 
    problema: '', 
    nome: '', 
    whatsapp: '' 
  });

  useEffect(() => {
    const lenis = new Lenis();
    function raf(time: number) { lenis.raf(time); requestAnimationFrame(raf); }
    requestAnimationFrame(raf);
    return () => lenis.destroy();
  }, []);

  const handleWhatsAppRedirect = () => {
    const phone = "5511999999999"; 
    const text = `Olá, sou ${formData.nome}, tenho uma loja (${formData.segmento}), recebo cerca de ${formData.volume} leads e meu maior desafio é: ${formData.problema}. Quero entender como vocês podem me ajudar.`;
    window.open(`https://wa.me/${phone}?text=${encodeURIComponent(text)}`, '_blank');
  };

  const painCards = [
    { title: "Leads que não avançam", text: "Mensagens ignoradas e negociações que esfriam rapidamente no meio do funil de vendas." },
    { title: "Tempo perdido com curiosos", text: "Sua equipe gasta energia com pessoas que não têm potencial de compra no curto prazo." },
    { title: "Falta de previsibilidade", text: "Você não sabe exatamente de onde virão as próximas vendas ou se a meta do mês será batida." },
    { title: "Baixa conversão no WhatsApp", text: "Muitos leads chegam, mas o processo atual não consegue transformar volume em assinaturas de contrato." },
  ];

  const stepsList = [
    { num: "01", title: "Aquisição Inteligente", desc: "Campanhas de altíssima precisão focadas no cliente com intenção de financiamento ou troca." },
    { num: "02", title: "Filtro de Intenção", desc: "Qualificação prévia para separar quem está apenas pesquisando de quem quer comprar agora." },
    { num: "03", title: "Direcionamento Estratégico", desc: "O lead já chega mastigado no WhatsApp do seu vendedor, com dados e contexto." },
    { num: "04", title: "Conversão Assistida", desc: "Acompanhamento numérico e estruturação do script de vendas comercial final." },
  ];

  return (
    <div className="bg-[#0A0A0A] text-white font-ui antialiased selection:bg-[var(--color-accent)] selection:text-black">
      
      {/* 1. HERO */}
      <NextHero onCtaClick={() => document.getElementById("form")?.scrollIntoView({ behavior: "smooth" })} />

      {/* 2. DORES */}
      <section className="py-24 px-8 max-w-7xl mx-auto relative z-10">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-24 bg-gradient-to-b from-[var(--color-accent)] to-transparent opacity-50"></div>
        <div className="text-center mb-16 mt-12">
          <h2 className="text-[clamp(32px,5vw,60px)] font-black uppercase text-white font-display leading-[0.95] tracking-[-0.02em] mb-4">
            O problema não é gerar leads. <br className="hidden md:block"/> <span className="text-[var(--color-accent)]">É desperdiçar oportunidades.</span>
          </h2>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {painCards.map((card, idx) => (
            <div key={idx} className="p-8 bg-[#1C1C1C] border border-white/5 hover:border-[var(--color-accent)]/30 transition-all group rounded-sm relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-[var(--color-accent)] to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <h3 className="font-bold text-[clamp(13px,1.2vw,15px)] mb-3 text-white uppercase tracking-[0.12em] font-ui">{card.title}</h3>
              <p className="text-[clamp(12px,1.1vw,15px)] text-[var(--color-muted)] leading-[1.7] tracking-[0.05em] font-ui">{card.text}</p>
            </div>
          ))}
        </div>
        <div className="text-center mt-12 border border-white/10 px-8 py-3 rounded-full uppercase font-ui text-[11px] tracking-[0.2em] text-[var(--color-muted)] shadow-[0_0_20px_rgba(255,255,255,0.02)] w-fit mx-auto">
           A maioria das lojas perde vendas no atendimento — não no marketing.
        </div>
      </section>

      {/* 3. SIMULAÇÃO LEAD - ANTES vs DEPOIS */}
      <LeadSimulation />

      {/* 3.1. LOGOS DOS CLIENTES */}
      <ClientsSection />

      {/* 4. COMO FUNCIONA (SISTEMA) */}
      <section className="py-24 bg-[#0A0A0A] border-t border-white/10 relative overflow-hidden">
        <div className="absolute bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-[0.03] mix-blend-overlay inset-0 pointer-events-none"></div>
        <div className="max-w-7xl mx-auto px-8">
          <div className="text-center mb-20">
             <div className="w-1.5 h-1.5 bg-[var(--color-accent)] rounded-full mx-auto mb-6 shadow-[0_0_10px_var(--color-accent)]" />
            <h2 className="text-[clamp(32px,4vw,52px)] font-black uppercase tracking-[-0.02em] leading-[0.95] font-display">
              Método de <span className="text-[var(--color-accent)] block mt-2">Engenharia de Vendas</span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-4 gap-8 relative">
            <div className="hidden md:block absolute top-[28px] left-[10%] right-[10%] h-px bg-white/10 z-0"></div>
            
            {stepsList.map((stepItem, i) => (
              <div key={i} className="relative z-10 flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full bg-[#1C1C1C] border border-[var(--color-accent)] text-[var(--color-accent)] font-light font-ui text-[13px] tracking-[0.15em] flex items-center justify-center mb-6 shadow-[0_0_20px_rgba(245,197,24,0.1)]">
                  {stepItem.num}
                </div>
                <h3 className="text-[clamp(13px,1.2vw,15px)] font-bold uppercase tracking-[0.12em] mb-3 text-white font-ui">{stepItem.title}</h3>
                <p className="text-[clamp(12px,1.1vw,15px)] text-[var(--color-muted)] font-ui max-w-[200px] leading-[1.7] tracking-[0.05em] mx-auto">{stepItem.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. POSICIONAMENTO SAAS + FAKE DASHBOARD */}
      <section className="py-32 relative bg-[#1C1C1C] border-y border-white/10 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A0A0A] to-[#1C1C1C]"></div>
        
        <div className="max-w-7xl mx-auto px-8 relative z-10 text-center mb-16">
          <h2 className="text-[clamp(48px,8vw,120px)] font-black uppercase font-display tracking-tighter mix-blend-difference text-white opacity-20 mb-[-30px]">
             Next Performance
          </h2>
          <p className="text-[clamp(24px,3vw,36px)] text-[var(--color-accent)] font-bold italic font-display inline-block relative z-20">
            "Agências geram leads. A Next estrutura vendas."
          </p>
        </div>

        <div className="max-w-5xl mx-auto px-8 relative z-10 mb-20">
          <div className="w-full bg-[#0A0A0A] rounded-md border border-white/10 shadow-[0_20px_60px_rgba(0,0,0,0.8)] p-6 relative">
            <div className="flex gap-2 mb-6 border-b border-white/5 pb-4">
              <div className="w-3 h-3 rounded-full bg-red-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-500/50"></div>
              <div className="w-3 h-3 rounded-full bg-green-500/50"></div>
            </div>
            
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="bg-[#1C1C1C] p-6 border border-white/5 flex flex-col items-center text-center">
                <span className="text-[var(--color-accent)] text-5xl font-display font-bold mb-2">+42%</span>
                <span className="text-[clamp(12px,1.1vw,15px)] uppercase text-[var(--color-muted)] font-ui tracking-[0.05em]">Aumento na Conversão</span>
              </div>
              <div className="bg-[#1C1C1C] p-6 border border-white/5 flex flex-col items-center text-center">
                <span className="text-[var(--color-accent)] text-5xl font-display font-bold mb-2">-60%</span>
                <span className="text-[clamp(12px,1.1vw,15px)] uppercase text-[var(--color-muted)] font-ui tracking-[0.05em]">Tempo de Atendimento</span>
              </div>
              <div className="bg-[#1C1C1C] p-6 border border-white/5 flex flex-col items-center text-center">
                <span className="text-[var(--color-accent)] text-5xl font-display font-bold mb-2">3x</span>
                <span className="text-[clamp(12px,1.1vw,15px)] uppercase text-[var(--color-muted)] font-ui tracking-[0.05em]">Aproveitamento de Leads</span>
              </div>
            </div>

            <div className="w-full h-32 bg-[#1C1C1C] border border-white/5 relative flex items-end overflow-hidden pb-4 px-4 gap-2">
               {[40, 60, 45, 80, 50, 90, 100].map((h, i) => (
                 <div key={i} className={`flex-1 ${i === 6 ? 'bg-[var(--color-accent)]' : 'bg-white/10'} rounded-t-sm`} style={{ height: `${h}%` }}></div>
               ))}
            </div>

            <div className="absolute -bottom-6 -right-6 lg:-right-12 lg:-bottom-12 flex flex-col gap-3">
               <div className="bg-[var(--color-accent)] text-black px-4 py-2 font-ui font-semibold text-[11px] uppercase tracking-[0.2em] shadow-lg transform rotate-3">
                 🔥 Atendemos no máximo 3 lojas por cidade
               </div>
               <div className="bg-white/90 text-black px-4 py-2 font-ui font-semibold text-[11px] uppercase tracking-[0.2em] shadow-lg transform -rotate-2">
                 ⚡ Implementação em até 7 dias
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. FORMULÁRIO MULTI-STEP */}
      <section id="form" className="py-32 bg-[#0A0A0A] relative">
        <div className="absolute top-0 right-1/4 w-[400px] h-[400px] bg-[var(--color-accent)]/5 blur-[120px] rounded-full mix-blend-screen pointer-events-none" />
        
        <div className="max-w-2xl mx-auto px-8 relative z-10">
          <div className="text-center mb-10">
            <h2 className="text-[clamp(32px,4vw,52px)] font-black uppercase text-white tracking-[-0.02em] font-display mb-2">Aplicar para estruturação</h2>
            <p className="text-[var(--color-accent)] text-[11px] font-ui font-semibold tracking-[0.2em] uppercase">Leva menos de 2 minutos. Sem compromisso.</p>
          </div>

          <div className="mb-12 h-[2px] bg-white/5 overflow-hidden">
            <div className="h-full bg-[var(--color-accent)] transition-all duration-500 ease-out" style={{ width: `${(step/4)*100}%` }} />
          </div>

          <div className="bg-[#1C1C1C] p-8 md:p-12 border border-white/10 relative">
            <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-[var(--color-accent)] to-transparent opacity-30"></div>
            
            {step === 1 && (
              <div className="space-y-8">
                <h2 className="text-[clamp(13px,1.2vw,15px)] font-bold uppercase tracking-[0.12em] text-[var(--color-accent)] font-ui text-center">Qual seu segmento?</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {["Multimarca", "Concessionária", "Moto", "Caminhões"].map(opt => (
                    <button 
                      key={opt} 
                      onClick={() => { setFormData({...formData, segmento: opt}); setStep(2); }} 
                      className="w-full p-5 bg-[#0A0A0A] border border-white/5 text-center hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)]/5 transition-all font-ui font-bold text-[13px] tracking-[0.18em] text-white uppercase"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {step === 2 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h2 className="text-[clamp(13px,1.2vw,15px)] font-bold uppercase tracking-[0.12em] text-[var(--color-accent)] font-ui text-center">Volume de leads atual?</h2>
                <div className="grid gap-3">
                  {["0-50 leads", "51-200 leads", "Mais de 200 leads"].map(opt => (
                    <button 
                      key={opt} 
                      onClick={() => { setFormData({...formData, volume: opt}); setStep(3); }} 
                      className="w-full p-5 bg-[#0A0A0A] border border-white/5 text-center hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)]/5 transition-all font-ui font-bold text-[13px] tracking-[0.18em] text-white uppercase"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                <button onClick={() => setStep(1)} className="text-[12px] text-white/40 hover:text-[var(--color-muted)] transition-colors mt-6 font-ui font-semibold uppercase tracking-[0.2em] w-full text-center flex items-center justify-center gap-2">
                  <span className="w-5 h-px bg-current inline-block"></span> Voltar
                </button>
              </div>
            )}

            {step === 3 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h2 className="text-[clamp(13px,1.2vw,15px)] font-bold uppercase tracking-[0.12em] text-[var(--color-accent)] font-ui text-center">Qual seu maior problema hoje?</h2>
                <div className="grid gap-3">
                  {["Leads que não avançam", "Tempo perdido com curiosos", "Falta de previsibilidade", "Baixa conversão no WhatsApp"].map(opt => (
                    <button 
                      key={opt} 
                      onClick={() => { setFormData({...formData, problema: opt}); setStep(4); }} 
                      className="w-full p-5 bg-[#0A0A0A] border border-white/5 text-center hover:border-[var(--color-accent)] hover:bg-[var(--color-accent)]/5 transition-all font-ui font-bold text-[13px] tracking-[0.18em] text-white uppercase"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
                <button onClick={() => setStep(2)} className="text-[12px] text-white/40 hover:text-[var(--color-muted)] transition-colors mt-6 font-ui font-semibold uppercase tracking-[0.2em] w-full text-center flex items-center justify-center gap-2">
                  <span className="w-5 h-px bg-current inline-block"></span> Voltar
                </button>
              </div>
            )}

            {step === 4 && (
              <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
                <h2 className="text-[clamp(13px,1.2vw,15px)] font-bold uppercase tracking-[0.12em] text-[var(--color-accent)] font-ui text-center">Para onde enviamos a proposta?</h2>
                <div className="space-y-4">
                  <div>
                    <input 
                      type="text" 
                      value={formData.nome}
                      onChange={(e) => setFormData({...formData, nome: e.target.value})}
                      className="w-full bg-[#0A0A0A] border border-white/10 p-5 text-white font-ui font-bold text-[13px] tracking-[0.18em] uppercase placeholder:text-[var(--color-muted)] focus:outline-none focus:border-[var(--color-accent)] transition-colors"
                      placeholder="SEU NOME COMPLETO"
                    />
                  </div>
                  <div>
                    <input 
                      type="tel" 
                      value={formData.whatsapp}
                      onChange={(e) => setFormData({...formData, whatsapp: e.target.value})}
                      className="w-full bg-[#0A0A0A] border border-white/10 p-5 text-white font-ui font-bold text-[13px] tracking-[0.18em] uppercase placeholder:text-[var(--color-muted)] focus:outline-none focus:border-[var(--color-accent)] transition-colors"
                      placeholder="DDD + WHATSAPP"
                    />
                  </div>
                </div>

                <button 
                  onClick={handleWhatsAppRedirect} 
                  disabled={!formData.nome || !formData.whatsapp}
                  className="w-full mt-8 p-5 bg-[var(--color-accent)] text-black font-ui font-bold text-[13px] uppercase tracking-[0.18em] hover:bg-white transition-colors disabled:opacity-50 flex items-center justify-center gap-3"
                >
                  Falar com Consultor
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className="stroke-current">
                    <path d="M5 12h14M12 5l7 7-7 7" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </button>
                <button onClick={() => setStep(3)} className="text-[12px] text-white/40 hover:text-[var(--color-muted)] transition-colors mt-6 font-ui font-semibold uppercase tracking-[0.2em] w-full text-center flex items-center justify-center gap-2">
                  <span className="w-5 h-px bg-current inline-block"></span> Voltar
                </button>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 8. CTA FINAL */}
      <section className="py-32 border-t border-white/5 bg-[#1C1C1C] text-center px-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-[var(--color-accent)]/5"></div>
        <div className="max-w-4xl mx-auto relative z-10 flex flex-col items-center">
          <h2 className="text-[clamp(42px,6vw,72px)] font-black uppercase text-white font-display mb-6 tracking-[-0.02em] leading-none">
            Pronto para transformar seu atendimento em um canal de <span className="text-[var(--color-accent)] block mt-2">vendas previsível?</span>
          </h2>
          <p className="text-[clamp(12px,1.1vw,15px)] font-ui text-[var(--color-muted)] uppercase tracking-[0.05em] mb-12 leading-[1.7] max-w-2xl">
            Leads qualificados chegando todos os dias. Sem desperdício. Sem achismo.
          </p>
          <button 
            onClick={() => {
              setStep(1);
              document.getElementById("form")?.scrollIntoView({ behavior: "smooth" });
            }} 
            className="w-fit bg-[var(--color-accent)] text-black px-12 py-5 font-ui font-bold text-[13px] uppercase tracking-[0.18em] hover:bg-white transition-all transform hover:-translate-y-1 shadow-[0_10px_30px_rgba(245,197,24,0.2)]"
          >
            Quero Começar Agora
          </button>
        </div>
      </section>

    </div>
  );
}
