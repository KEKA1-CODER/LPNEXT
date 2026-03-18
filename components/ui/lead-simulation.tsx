import React from 'react';
import { CheckCheck } from 'lucide-react';

export const LeadSimulation = () => {
  return (
    <section className="py-24 px-8 max-w-6xl mx-auto bg-[#0A0A0A] border-t border-white/10">
      <div className="text-center mb-16">
        <h2 className="text-[clamp(32px,4vw,52px)] font-black text-white uppercase tracking-[-0.02em] font-display leading-[0.95]">
          O cliente não deveria <span className="text-[var(--color-accent)] block mt-2">chegar frio.</span>
        </h2>
        <p className="mt-6 font-ui text-[clamp(12px,1.1vw,15px)] text-[var(--color-muted)] uppercase tracking-[0.05em] leading-[1.7]">
          A diferença entre gerar volume e estruturar vendas.
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-8 lg:gap-16 items-center">
        {/* Card ANTES - Agência Comum */}
        <div className="relative p-6 rounded-2xl bg-[#1C1C1C] border border-white/5 opacity-80 grayscale-[30%]">
          <div className="absolute -top-4 left-6 bg-red-900/80 text-white/90 text-[11px] font-ui font-semibold uppercase tracking-[0.2em] px-3 py-1 rounded-full border border-red-500/30">
            O Padrão do Mercado
          </div>
          <div className="flex flex-col gap-4 mt-6">
            <div className="self-start max-w-[85%] bg-[#2A2A2A] text-white/70 p-4 rounded-2xl rounded-tl-sm text-sm font-ui tracking-wide">
              Quanto custa o carro que vi no anúncio?
              <span className="block text-[10px] text-right mt-2 text-white/40">10:42</span>
            </div>
            <div className="self-end max-w-[85%] bg-[#1E3A8A]/20 text-white p-4 rounded-2xl rounded-tr-sm text-sm font-ui tracking-wide border border-blue-500/20">
              Olá! Qual carro seria? Temos vários modelos.
              <span className="flex items-center justify-end gap-1 text-[10px] mt-2 text-blue-400">
                10:45 <CheckCheck size={14} />
              </span>
            </div>
            <div className="self-start max-w-[85%] bg-[#2A2A2A] text-white/70 p-4 rounded-2xl rounded-tl-sm text-sm font-ui italic tracking-wide">
              *Visualizou e não respondeu*
            </div>
          </div>
        </div>

        {/* Card DEPOIS - Next Marketing */}
        <div className="relative p-6 rounded-2xl bg-gradient-to-b from-[#1C1C1C] to-[#0A0A0A] border border-[var(--color-accent)]/30 shadow-[0_0_40px_rgba(245,197,24,0.05)] transform md:scale-105">
          <div className="absolute -top-4 left-6 bg-[var(--color-accent)] text-black font-semibold text-[11px] font-ui uppercase tracking-[0.2em] px-3 py-1 rounded-full shadow-[0_0_15px_rgba(245,197,24,0.4)]">
            Next Performance System
          </div>
          <div className="flex flex-col gap-4 mt-6">
            <div className="self-start max-w-[90%] bg-[#2A2A2A] border border-[var(--color-accent)]/20 text-white p-4 rounded-2xl rounded-tl-sm text-sm font-ui leading-relaxed shadow-lg tracking-wide">
              <strong className="text-[var(--color-accent)] block mb-1">Novo Lead Qualificado! ⚡</strong>
              "Olá, sou o Marcos. Tenho interesse no SUV. Quero financiar, dou até R$ 30k de entrada e pretendo fechar negócio ainda este mês."
              <span className="block text-[10px] text-right mt-2 text-white/40">11:00</span>
            </div>
            <div className="self-end max-w-[85%] bg-[var(--color-accent)]/10 text-white p-4 rounded-2xl rounded-tr-sm text-sm font-ui border border-[var(--color-accent)]/30 tracking-wide">
              Marcos, excelente. O SUV está disponível na loja. Qual o melhor horário para você vir fazer o test drive hoje?
              <span className="flex items-center justify-end gap-1 text-[10px] mt-2 text-[var(--color-accent)]">
                11:02 <CheckCheck size={14} />
              </span>
            </div>
            <div className="self-start max-w-[85%] bg-[#2A2A2A] text-white p-4 rounded-2xl rounded-tl-sm text-sm font-ui border border-white/10 tracking-wide">
              Posso passar aí às 16h.
              <span className="block text-[10px] text-right mt-2 text-white/40">11:05</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
