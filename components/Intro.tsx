import Image from "next/image";
import RevealText from "./RevealText";


export default function Intro() {
  return (
    <section id="topo" className="flex flex-col md:flex-row">
      {/* ---------- coluna esquerda ---------- */}
      <div className="max-md:contents md:w-[54%]">
        {/* título */}
        <div className="relative order-1 flex min-h-[78svh] flex-col px-[4vw] pt-[14vw] pb-[6vw] md:h-svh md:min-h-0 md:px-[0.1vw] md:pt-[1.0vw] md:pb-[2.0vw]">
          <h1 className="text-[clamp(3.6rem,17vw,5.5rem)] font-light leading-[0.92] tracking-[-0.01em] md:text-[clamp(3.5rem,9.2vw,12rem)]">
            <RevealText block delay={150} stagger={140}>
              Christophe
            </RevealText>
            <RevealText block delay={290} stagger={140}>
              Rousseau
            </RevealText>
          </h1>

          <RevealText
            as="p"
            delay={650}
            className="mt-6 self-end text-[1.5rem] font-light md:mt-[1.2vw] md:pr-[0.5vw] md:text-[clamp(1.4rem,2.4vw,2.8rem)] mr-8"
          >
            Chris do Brasil
          </RevealText>

          <p className="mt-auto pt-16 text-[0.8rem] font-bold leading-relaxed md:text-[clamp(0.8rem,1vw,1.1rem)] md:px-[3.2vw]">
            Songbooks &amp; Transcrições
            <br />
            da Música Brasileira
          </p>
        </div>

        {/* foto de Chris */}
        <div
          id="sobre"
          className="order-3 w-[88%] max-md:mt-[10vw] max-md:ml-[4vw] md:mt-26"
        >
          <Image
            src="/images/about.jpg"
            alt="Chris do Brasil tocando violão ao ar livre, de óculos escuros e camisa azul"
            width={787}
            height={790}
            sizes="(min-width: 768px) 45vw, 80vw"
            className="h-auto w-full"
          />
        </div>
      </div>

      {/* ---------- coluna direita ---------- */}
      <div className="max-md:contents md:w-[46%]">
        <div className="relative order-2 h-[62svh] w-full md:h-[114svh]">
          <Image
            src="/images/header.jpeg"
            alt="Songbooks de transcrições de violão sobre uma mesa de madeira rústica"
            fill
            priority
            sizes="(min-width: 768px) 46vw, 100vw"
            className="object-cover object-[60%_50%]"
          />
        </div>

        <div className="order-4 px-[4vw] pt-[8vw] pb-[10vw] md:px-[3.5vw] md:pt-[7.4vw] md:pr-[3.5vw] md:pl-0 md:pb-[8vw]">
          <RevealText
            as="h2"
            className="text-[2rem] font-light md:text-[clamp(3.4rem,1.9vw,3.2rem)]"
          >
            Sobre
          </RevealText>

          <div className="mt-4 space-y-[1.6em] text-justify text-[1rem] font-light leading-[1.45] md:mt-[0.9vw] md:text-xl 2xl::text-[clamp(1.6rem,1.02vw,1.15rem)] [&_strong]:font-bold md:pr-16 2xl:pr-30">
            <p>
              Músico, cantor e pesquisador apaixonado pela música brasileira
              desde 1982. Na França e em toda a Europa, leva a riqueza do nosso
              violão aos palcos e no YouTube, compartilha releituras do repertório brasileiro.
            </p>
            <p>
              Além do canal no YouTube, reuniu anos de pesquisa em{" "}
              <strong>5 songbooks detalhados</strong>: três dedicados ao mestre{" "}
              <strong>João Gilberto</strong> e dois reunindo grandes nomes da{" "}
              <strong>Música Brasileira.</strong>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
