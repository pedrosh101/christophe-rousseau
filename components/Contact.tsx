import RevealText from "./RevealText";

const EMAIL = "crisdobrasil2005@gmail.com";

export default function Contact() {
  return (
    <section
      id="contato"
      className="flex flex-col bg-cream md:min-h-svh md:flex-row"
    >
      {/* coluna esquerda: título (mesma grade 54/46 do hero) */}
      <div className="flex flex-col px-[4vw] pt-[14vw] pb-10 md:w-[54%] md:px-[3.5vw] md:pt-[8vw] md:pb-[3vw]">
        <RevealText
          as="h2"
          className="text-[clamp(3.2rem,15vw,5rem)] font-light leading-[0.92] tracking-[-0.01em] md:text-[clamp(3.5rem,9.2vw,10rem)]"
        >
          Contato
        </RevealText>

        <p className="mt-auto pt-16 text-[0.8rem] font-bold leading-relaxed md:text-[clamp(0.8rem,1vw,1.1rem)]">
          Songbooks &amp; Transcrições
          <br />
          da Música Brasileira
        </p>
      </div>

      {/* coluna direita: texto + e-mail */}
      <div className="px-[4vw] pb-[16vw] md:w-[46%] md:px-0 md:pt-[10.5vw] md:pr-[3.5vw] md:pb-[3vw]">
        <p className="text-[1.15rem] font-light leading-[1.4] md:text-[clamp(1.1rem,1.5vw,1.8rem)]">
          Para obter dados, informações sobre os songbooks e diagramas de
          acordes para violão, é só fazer o pedido por e-mail.
        </p>

        <a
          href={`mailto:${EMAIL}?subject=${encodeURIComponent("Pedido de songbook")}`}
          className="link-line mt-10 inline-block break-all text-[1.3rem] font-medium leading-[1.2] md:mt-[3vw] md:text-[clamp(1.1rem,1.75vw,2.2rem)]"
        >
          {EMAIL}
        </a>

        <p className="mt-10 text-[0.9rem] font-light md:mt-[3vw] md:text-[clamp(0.85rem,1vw,1.1rem)]">
          YouTube
        </p>
      </div>
    </section>
  );
}
