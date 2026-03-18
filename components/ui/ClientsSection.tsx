export function ClientsSection() {
  const clients = [
    {
      name: "Partner 1",
      src: "https://i.ibb.co/hx2tK2Rg/preview-4.webp",
    },
    {
      name: "Partner 2",
      src: "https://i.ibb.co/Ps9XVH4t/preview-3.webp",
    },
    {
      name: "Partner 3",
      src: "https://i.ibb.co/NdRCxrL6/preview-2.webp",
    },
    {
      name: "Partner 4",
      src: "https://i.ibb.co/dwM5zHDZ/preview-1.webp",
    },
    {
      name: "Partner 5",
      src: "https://i.ibb.co/cSsJ6jvg/preview.webp",
    },
  ];

  const duplicatedClients = [...clients, ...clients, ...clients, ...clients];

  return (
    <>
      <style>{`
        .clients-section {
          width: 100%;
          padding: 64px 0 72px;
          background: #0a0a0a;
          border-top: 1px solid rgba(255,255,255,0.06);
          border-bottom: 1px solid rgba(255,255,255,0.06);
          overflow: hidden;
        }
        .clients-label {
          font-family: 'Barlow Condensed', sans-serif;
          font-size: 11px;
          font-weight: 600;
          letter-spacing: 0.25em;
          text-transform: uppercase;
          color: rgba(255,255,255,0.3);
          text-align: center;
          margin-bottom: 50px;
        }
        .clients-track-wrapper {
          position: relative;
          width: 100%;
          overflow: hidden;
        }
        .clients-track-wrapper::before,
        .clients-track-wrapper::after {
          content: '';
          position: absolute;
          top: 0;
          bottom: 0;
          width: 250px;
          z-index: 2;
          pointer-events: none;
        }
        .clients-track-wrapper::before {
          left: 0;
          background: linear-gradient(to right, #0a0a0a, transparent);
        }
        .clients-track-wrapper::after {
          right: 0;
          background: linear-gradient(to left, #0a0a0a, transparent);
        }
        .clients-track {
          display: flex;
          align-items: center;
          gap: 100px;
          width: max-content;
          animation: marquee 35s linear infinite;
        }
        .clients-track:hover {
          animation-play-state: paused;
        }
        .client-logo-item {
          display: flex;
          align-items: center;
          justify-content: center;
          height: 80px; /* Aumentado a altura para corrigir tamanho */
          flex-shrink: 0;
          opacity: 0.5;
          filter: grayscale(100%) brightness(2);
          transition: opacity 0.4s, filter 0.4s, transform 0.4s;
        }
        .client-logo-item:hover {
          opacity: 1;
          filter: grayscale(0%) brightness(1);
          transform: scale(1.05); /* Pequeno scale premium no hover */
        }
        .client-logo-item img {
          height: 100%;
          width: auto;
          max-width: 200px; /* Aumentado limite de largura */
          object-fit: contain;
        }
        @keyframes marquee {
          0% { transform: translateX(0); }
          /* Transform math perfeito: translada até o início do grupo 3 (exatamente 50% dos itens do grupo 1 e 2 + a metade do gap compensada) */
          100% { transform: translateX(calc(-50% - 50px)); }
        }
        @media (max-width: 768px) {
          .clients-track { gap: 60px; }
          .client-logo-item { height: 50px; max-width: 150px; }
          .clients-track-wrapper::before,
          .clients-track-wrapper::after { width: 100px; }
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(calc(-50% - 30px)); }
          }
        }
      `}</style>

      <section className="clients-section">
        <p className="clients-label">Empresas que confiam no nosso trabalho</p>
        <div className="clients-track-wrapper">
          <div className="clients-track">
            {duplicatedClients.map((client, i) => (
              <div className="client-logo-item" key={i}>
                <img src={client.src} alt={client.name} />
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
