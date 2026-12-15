// Busto do Euclides em traço preto (perfil, barba, faixa no cabelo e manto), desenhado à mão em SVG.
export default function BustoEuclides({ size = 44, className = '', title = 'Busto de Euclides' }) {
  return (
    <svg className={className} width={size * 0.86} height={size} viewBox="0 0 100 116" role="img" aria-label={title}
      fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      {/* cabeça: nuca, topo, testa e perfil */}
      <path d="M36 60 C28 52 26 40 31 31 C36 21 48 17 58 20 C64 22 67 27 67 33" />
      <path d="M67 33 C67 37 66 39 67 42 L70 50 C71 52 70 53 68 53 L66 54" />
      {/* bigode e barba */}
      <path d="M66 54 C67 56 66 58 63 58 C61 58 59 57 58 56" />
      <path d="M66 57 C69 61 70 65 68 68 C70 71 68 75 65 76 C65 79 62 81 59 80 C57 83 53 83 51 81 C48 82 45 80 45 77 C42 76 41 72 43 70 C41 68 41 65 42 63" />
      <path d="M61 61 c2 2 1 5 -1 6 M55 64 c2 2 1 5 -1 6 M62 69 c2 2 1 4 -1 5 M49 68 c2 2 1 5 -1 6 M56 72 c2 2 1 4 -1 5" strokeWidth="1.6" />
      {/* olho, sobrancelha e orelha */}
      <path d="M58 41 C60 39 63 39 65 40" strokeWidth="1.8" />
      <path d="M59 44.5 C60.5 43.6 62 43.6 63.2 44.4" strokeWidth="1.8" />
      <path d="M45 41 C41 40 39 44 40 48 C41 52 44 53 46 51" strokeWidth="1.9" />
      {/* faixa e cachos do cabelo */}
      <path d="M32 33 C42 27 54 25 64 27" strokeWidth="1.9" />
      <path d="M36 25 c2-3 6-3 7 0 M45 21 c2-3 6-3 7 0 M54 20 c2-2 6-2 7 1 M30 38 c-2 3 0 6 3 6 M30 47 c-2 3 0 6 3 6 M51 30 c1 3 4 4 6 2 M58 29 c1 3 4 4 6 2" strokeWidth="1.6" />
      {/* pescoço */}
      <path d="M38 63 C39 70 38 76 36 82" />
      {/* ombros e manto */}
      <path d="M36 82 C26 84 18 90 15 104 L85 104 C83 94 78 87 70 84 C66 82 63 81 60 81" />
      <path d="M26 104 C30 94 40 87 52 84 M44 104 C48 96 56 89 66 86 M62 104 C64 97 70 92 77 90" strokeWidth="1.7" />
      {/* pedestal */}
      <path d="M40 104 L42 110 L58 110 L60 104 M34 113.5 L66 113.5 M42 110 L38 113.5 M58 110 L62 113.5" strokeWidth="2" />
    </svg>
  );
}
