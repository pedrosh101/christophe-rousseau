const links = [
  { href: "#sobre", label: "Sobre" },
  { href: "#songbooks", label: "Songbooks" },
  { href: "#contato", label: "Contato" },
];

export default function Footer() {
  return (
    <footer className="bg-ink px-[4vw] pt-14 pb-6 text-cream md:px-[3.5vw] md:pt-[4vw] md:pb-[1.6vw]">
      <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
        <p className="text-[0.8rem] font-bold leading-relaxed md:text-[clamp(0.8rem,1vw,1.1rem)]">
          Songbooks &amp; Transcrições
          <br />
          da Música Brasileira
        </p>

        <nav
          aria-label="Rodapé"
          className="flex gap-6 text-[0.75rem] font-medium uppercase tracking-[0.04em] md:text-[0.8rem]"
        >
          {links.map((l) => (
            <a key={l.href} href={l.href} className="link-line">
              {l.label}
            </a>
          ))}
          <a href="#topo" className="link-line">
            Topo ↑
          </a>
        </nav>
      </div>

      <p
        aria-hidden="true"
        className="mt-14 overflow-hidden whitespace-nowrap text-[11.2vw] font-light leading-[0.9] tracking-[-0.02em] md:mt-[3vw]"
      >
        Christophe Rousseau
      </p>

      <div className="mt-6 flex flex-col gap-1 border-t border-cream/25 pt-4 text-[0.85rem] font-light md:mt-[2vw] md:flex-row md:justify-between">
        <span>© 2026 Christophe Rousseau — Chris do Brasil</span>
        <span>Músico, cantor e pesquisador da música brasileira</span>
      </div>
    </footer>
  );
}
