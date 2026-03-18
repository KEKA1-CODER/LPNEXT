"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";

export const NextHero = ({ onCtaClick }: { onCtaClick?: () => void }) => {
  const heroRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    if (!hero) return;

    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const x = (clientX / innerWidth - 0.5) * 12;
      const y = (clientY / innerHeight - 0.5) * 8;
      const img = hero.querySelector<HTMLElement>(".hero-bg-img");
      if (img) {
        img.style.transform = `scale(1.08) translate(${x}px, ${y}px)`;
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700;900&family=Barlow+Condensed:wght@300;400;600;700&display=swap');

        .hero-root {
          position: relative;
          width: 100%;
          height: 100svh;
          min-height: 700px;
          overflow: hidden;
          background: #000;
          display: flex;
          align-items: center;
          justify-content: center;
          font-family: 'Barlow Condensed', sans-serif;
        }

        /* ── Background image ── */
        .hero-bg-img {
          position: absolute;
          inset: -6%;
          width: 112%;
          height: 112%;
          object-fit: cover;
          object-position: center 60%;
          transform: scale(1.08);
          transition: transform 0.9s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          will-change: transform;
        }

        /* ── Multi-layer overlay: keeps image visible bottom-right, dark on top-left where copy lives ── */
        .hero-overlay {
          position: absolute;
          inset: 0;
          background:
            /* horizontal gradient: dark left, transparent right */
            linear-gradient(
              105deg,
              rgba(0,0,0,0.88) 0%,
              rgba(0,0,0,0.72) 38%,
              rgba(0,0,0,0.30) 62%,
              rgba(0,0,0,0.10) 100%
            ),
            /* vertical gradient: dark top, slightly lighter bottom */
            linear-gradient(
              to bottom,
              rgba(0,0,0,0.50) 0%,
              rgba(0,0,0,0.10) 50%,
              rgba(0,0,0,0.65) 100%
            );
          z-index: 1;
        }

        /* ── Grain texture ── */
        .hero-grain {
          position: absolute;
          inset: 0;
          z-index: 2;
          opacity: 0.045;
          background-image: url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E");
          background-size: 180px 180px;
          pointer-events: none;
        }

        /* ── Amber light flare ── */
        .hero-flare {
          position: absolute;
          bottom: -10%;
          right: 5%;
          width: 55%;
          height: 70%;
          background: radial-gradient(ellipse at 70% 80%, rgba(200,140,40,0.13) 0%, transparent 65%);
          z-index: 2;
          pointer-events: none;
        }

        /* ── Content ── */
        .hero-content {
          position: relative;
          z-index: 10;
          width: 100%;
          max-width: 1280px;
          padding: 0 6vw;
          display: flex;
          flex-direction: column;
          gap: 0;
        }

        /* Badge */
        .hero-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          background: rgba(255,255,255,0.06);
          border: 1px solid rgba(255,255,255,0.12);
          border-radius: 999px;
          padding: 6px 16px 6px 10px;
          width: fit-content;
          margin-bottom: 28px;
          animation: fadeUp 0.7s ease both;
          animation-delay: 0.1s;
        }
        .hero-badge-dot {
          width: 8px;
          height: 8px;
          background: #F5C518;
          border-radius: 50%;
          box-shadow: 0 0 8px #F5C518;
          animation: pulse 2s ease infinite;
        }
        .hero-badge span {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.2em;
          color: rgba(255,255,255,0.7);
          text-transform: uppercase;
        }

        /* Headline */
        .hero-headline {
          font-family: 'Playfair Display', serif;
          font-size: clamp(52px, 7vw, 110px);
          font-weight: 900;
          line-height: 0.92;
          letter-spacing: -0.02em;
          color: #fff;
          text-transform: uppercase;
          margin: 0 0 16px;
          animation: fadeUp 0.8s ease both;
          animation-delay: 0.25s;
        }
        .hero-headline .accent {
          color: #F5C518;
          display: block;
        }

        /* Sub */
        .hero-sub {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: clamp(12px, 1.1vw, 14px);
          font-weight: 400;
          letter-spacing: 0.22em;
          color: rgba(255,255,255,0.55);
          text-transform: uppercase;
          max-width: 480px;
          line-height: 1.8;
          margin-bottom: 44px;
          animation: fadeUp 0.8s ease both;
          animation-delay: 0.4s;
        }

        /* CTA row */
        .hero-cta-row {
          display: flex;
          align-items: center;
          gap: 24px;
          flex-wrap: wrap;
          animation: fadeUp 0.8s ease both;
          animation-delay: 0.55s;
        }

        .btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 12px;
          background: #F5C518;
          color: #000;
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 13px;
          font-weight: 700;
          letter-spacing: 0.18em;
          text-transform: uppercase;
          padding: 18px 32px;
          border: none;
          cursor: pointer;
          transition: background 0.2s, transform 0.2s, box-shadow 0.2s;
          clip-path: polygon(0 0, calc(100% - 12px) 0, 100% 12px, 100% 100%, 12px 100%, 0 calc(100% - 12px));
        }
        .btn-primary:hover {
          background: #ffd740;
          transform: translateY(-2px);
          box-shadow: 0 12px 40px rgba(245,197,24,0.30);
        }
        .btn-primary svg {
          transition: transform 0.2s;
        }
        .btn-primary:hover svg {
          transform: translateX(4px);
        }

        .btn-ghost {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 12px;
          font-weight: 600;
          letter-spacing: 0.2em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.5);
          background: none;
          border: none;
          cursor: pointer;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          padding: 0;
          transition: color 0.2s;
        }
        .btn-ghost::after {
          content: '';
          display: block;
          width: 28px;
          height: 1px;
          background: currentColor;
          transition: width 0.3s;
        }
        .btn-ghost:hover {
          color: rgba(255,255,255,0.85);
        }
        .btn-ghost:hover::after {
          width: 44px;
        }

        /* ── Stats strip bottom ── */
        .hero-stats {
          position: absolute;
          bottom: 0;
          left: 0;
          right: 0;
          z-index: 10;
          display: flex;
          align-items: stretch;
          border-top: 1px solid rgba(255,255,255,0.08);
          animation: fadeUp 0.8s ease both;
          animation-delay: 0.7s;
        }
        .hero-stat {
          flex: 1;
          padding: 20px 32px;
          border-right: 1px solid rgba(255,255,255,0.08);
          display: flex;
          flex-direction: column;
          gap: 4px;
          background: rgba(0,0,0,0.45);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
        }
        .hero-stat:last-child { border-right: none; }
        .hero-stat-value {
          font-family: 'Playfair Display', serif;
          font-size: clamp(22px, 2.5vw, 32px);
          font-weight: 700;
          color: #F5C518;
          line-height: 1;
        }
        .hero-stat-label {
          font-size: 10px;
          font-weight: 600;
          letter-spacing: 0.2em;
          color: rgba(255,255,255,0.4);
          text-transform: uppercase;
        }

        /* ── Scroll indicator ── */
        .hero-scroll {
          position: absolute;
          right: 40px;
          top: 50%;
          transform: translateY(-50%);
          z-index: 10;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 12px;
          animation: fadeIn 1s ease both;
          animation-delay: 1s;
        }
        .hero-scroll-line {
          width: 1px;
          height: 60px;
          background: linear-gradient(to bottom, transparent, rgba(255,255,255,0.3), transparent);
          animation: scrollLine 2s ease infinite;
        }
        .hero-scroll-text {
          font-size: 9px;
          letter-spacing: 0.25em;
          color: rgba(255,255,255,0.35);
          text-transform: uppercase;
          writing-mode: vertical-rl;
        }

        /* ── Keyframes ── */
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(24px); }
          to   { opacity: 1; transform: translateY(0); }
        }
        @keyframes fadeIn {
          from { opacity: 0; }
          to   { opacity: 1; }
        }
        @keyframes pulse {
          0%, 100% { opacity: 1; transform: scale(1); }
          50%       { opacity: 0.6; transform: scale(0.85); }
        }
        @keyframes scrollLine {
          0%   { transform: scaleY(0); transform-origin: top; }
          50%  { transform: scaleY(1); transform-origin: top; }
          51%  { transform: scaleY(1); transform-origin: bottom; }
          100% { transform: scaleY(0); transform-origin: bottom; }
        }

        /* ── Responsive ── */
        @media (max-width: 768px) {
          .hero-scroll { display: none; }
          .hero-stats { display: none; }
          .hero-content { padding: 0 24px; }
          .hero-overlay {
            background:
              linear-gradient(to bottom, rgba(0,0,0,0.75) 0%, rgba(0,0,0,0.55) 60%, rgba(0,0,0,0.80) 100%);
          }
        }
      `}</style>

      <section className="hero-root" ref={heroRef}>
        {/* Background image */}
        <Image
          src="/hero-car.jpg"
          alt="Luxury car showroom"
          fill
          priority
          quality={90}
          className="hero-bg-img"
          style={{ objectFit: "cover", objectPosition: "center 60%" }}
        />

        {/* Overlays */}
        <div className="hero-overlay" />
        <div className="hero-grain" />
        <div className="hero-flare" />

        {/* Scroll indicator */}
        <div className="hero-scroll">
          <div className="hero-scroll-line" />
          <span className="hero-scroll-text">Scroll</span>
        </div>

        {/* Main content */}
        <div className="hero-content">
          <div className="hero-badge">
            <div className="hero-badge-dot" />
            <span>Next Marketing</span>
          </div>

          <h1 className="hero-headline">
            Leads
            <br />
            Qualificados
            <br />
            Para Lojas
            <br />
            de Veículos que
            <br />
            Querem Vender com
            <span className="accent">Previsibilidade.</span>
          </h1>

          <p className="hero-sub">
            Estruturamos aquisição, filtramos o cliente e entregamos
            <br />no seu WhatsApp pronto para avançar na compra.
          </p>

          <div className="hero-cta-row">
            <button className="btn-primary" onClick={onCtaClick}>
              Quero Receber Leads Qualificados
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M3 8h10M9 4l4 4-4 4" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
            <button className="btn-ghost" onClick={() => document.getElementById("form")?.scrollIntoView({ behavior: "smooth" })}>Ver como funciona</button>
          </div>
        </div>

        {/* Stats strip */}
        <div className="hero-stats">
          <div className="hero-stat">
            <span className="hero-stat-value">+42%</span>
            <span className="hero-stat-label">Aumento na Conversão</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-value">−60%</span>
            <span className="hero-stat-label">Tempo de Atendimento</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-value">3×</span>
            <span className="hero-stat-label">Aproveitamento de Leads</span>
          </div>
          <div className="hero-stat">
            <span className="hero-stat-value">≤7 dias</span>
            <span className="hero-stat-label">Implementação</span>
          </div>
        </div>
      </section>
    </>
  );
}
