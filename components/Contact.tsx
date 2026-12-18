import RevealText from "./RevealText";

const EMAIL = "crisdobrasil2005@gmail.com";

export default function Contact() {
  return (
    <section
      id="contato"
      className="flex flex-col items-center justify-center bg-cream px-[4vw] py-[18vw] text-center md:px-[3.5vw] md:py-[6vw]"
    >
      <div className="mx-auto flex max-w-2xl flex-col items-center">
        <span className="text-[0.7rem] font-medium uppercase tracking-[0.14em] opacity-75 md:text-[0.75rem]">
          [ Contato ]
        </span>

        <RevealText
          as="h2"
          className="mt-5 text-[clamp(2.5rem,9vw,4.5rem)] font-light leading-[1.02] tracking-[-0.02em]"
        >
          Peça seu songbook.
        </RevealText>

        <p className="mt-5 max-w-lg text-[0.95rem] font-light leading-relaxed opacity-75 md:text-[1.05rem]">
          Para obter dados, informações sobre os songbooks e diagramas de
          acordes para violão, é só fazer o pedido por e-mail.
        </p>

        <a
          href={`mailto:${EMAIL}?subject=${encodeURIComponent("Pedido de songbook")}`}
          className="mt-9 inline-block bg-ink px-7 py-3.5 text-[0.72rem] font-medium uppercase tracking-[0.14em] text-cream transition-opacity hover:opacity-85 md:text-[0.75rem]"
        >
          Enviar e-mail
        </a>
      </div>
    </section>
  );
}
