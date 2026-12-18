const links = [
  { href: "#sobre", label: "Sobre" },
  { href: "#songbooks", label: "Songbooks" },
  { href: "#contato", label: "Contato" },
];


export default function Nav() {
  return (
    <nav
      aria-label="Principal"
      className="fixed top-0 right-0 z-50 flex gap-5 px-[4vw] py-5 text-[0.8rem] font-bold uppercase tracking-[0.08em] text-white mix-blend-difference md:gap-12 md:px-[1.6vw] md:py-[1.1vw] md:text-[1.3rem]"
    >
      {links.map((l) => (
        <a key={l.href} href={l.href}>
          {l.label}
        </a>
      ))}
    </nav>
  );
}
