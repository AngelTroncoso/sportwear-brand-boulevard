export function WhatsAppButton() {
  return (
    <>
      <style>{`
        @keyframes whatsapp-bounce {
          0%   { transform: scale(1);    box-shadow: 0 4px 16px rgba(0,0,0,0.3); }
          30%  { transform: scale(1.25); box-shadow: 0 8px 24px rgba(37,211,102,0.5); }
          50%  { transform: scale(1.1);  box-shadow: 0 6px 20px rgba(37,211,102,0.3); }
          70%  { transform: scale(1.2);  box-shadow: 0 8px 24px rgba(37,211,102,0.4); }
          100% { transform: scale(1);    box-shadow: 0 4px 16px rgba(0,0,0,0.3); }
        }
        .whatsapp-btn {
          position: fixed;
          bottom: 1.5rem;
          right: 1.5rem;
          z-index: 9999;
          display: flex;
          align-items: center;
          justify-content: center;
          width: 3.25rem;
          height: 3.25rem;
          border-radius: 50%;
          background-color: #25D366;
          box-shadow: 0 4px 16px rgba(0,0,0,0.3);
          animation: whatsapp-bounce 2s ease-in-out infinite;
          text-decoration: none;
          transition: background-color 0.2s ease;
        }
        .whatsapp-btn:hover {
          background-color: #1ebe5d;
          animation-play-state: paused;
          transform: scale(1.15);
        }
        .whatsapp-btn:hover .whatsapp-tooltip {
          opacity: 1;
          transform: translateX(-0.5rem);
          pointer-events: auto;
        }
        .whatsapp-tooltip {
          position: absolute;
          right: calc(100% + 0.75rem);
          white-space: nowrap;
          background-color: #1a1a1a;
          color: #ffffff;
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.03em;
          padding: 0.375rem 0.75rem;
          border-radius: 0.375rem;
          opacity: 0;
          pointer-events: none;
          transform: translateX(0.25rem);
          transition: opacity 0.2s ease, transform 0.2s ease;
        }
        .whatsapp-tooltip::after {
          content: '';
          position: absolute;
          top: 50%;
          right: -0.3rem;
          transform: translateY(-50%) rotate(45deg);
          width: 0.5rem;
          height: 0.5rem;
          background-color: #1a1a1a;
        }
      `}</style>
      <a
        href="https://wa.me/56986337614"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Contáctanos por WhatsApp"
        className="whatsapp-btn"
      >
        <span className="whatsapp-tooltip">Contáctanos por WhatsApp</span>
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          width="28"
          height="28"
          fill="#ffffff"
          aria-hidden="true"
        >
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>
    </>
  );
}
