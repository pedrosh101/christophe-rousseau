const links = [
  { href: "#sobre", label: "Sobre" },
  { href: "#songbooks", label: "Songbooks" },
  { href: "#contato", label: "Contato" },
];

const socialLinks = [
  {
    href: "https://www.facebook.com/christophe.rousseau.94/",
    label: "Facebook",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="h-6 w-6"
      >
        <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
      </svg>
    ),
  },
  {
    href: "https://www.youtube.com/@ChristopheRousseau",
    label: "YouTube",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="h-6 w-6"
      >
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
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
          className="flex items-center gap-6 text-[0.75rem] font-medium uppercase tracking-[0.04em] md:text-[0.8rem]"
        >
          {socialLinks.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={s.label}
              className="transition-opacity hover:opacity-70"
            >
              {s.icon}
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
