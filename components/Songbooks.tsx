import Image from "next/image";
import RevealText from "./RevealText";

const EMAIL = "crisdobrasil2005@gmail.com";

type Book = {
  title: string;
  detail: string;
  image: string;
  width: number;
  height: number;
  alt: string;
};

const joao: Book[] = [
  {
    title: "Songbook 1",
    detail: "Discos 1959–1961",
    image: "/images/songbook1.jpg",
    width: 1410,
    height: 2250,
    alt: "Capa do Songbook 1 de João Gilberto, com violão amarelo e rosa",
  },
  {
    title: "Songbook 2",
    detail: "Discos 1970–1977",
    image: "/images/songbook2.jpg",
    width: 1410,
    height: 2250,
    alt: "Capa do Songbook 2 de João Gilberto, com violão verde",
  },
  {
    title: "Songbook 3",
    detail: "Discos 1981–2000",
    image: "/images/songbook3.jpg",
    width: 1410,
    height: 2250,
    alt: "Capa do Songbook 3 de João Gilberto, com violão verde-claro",
  },
];

const varios: Book[] = [
  {
    title: "Songbook 1",
    detail: "60 músicas da MPB",
    image: "/images/varios1.jpg",
    width: 1410,
    height: 2250,
    alt: "Capa do Songbook 1 de Vários Artistas Brasileiros, com moldura verde",
  },
  {
    title: "Songbook 2",
    detail: "60 músicas da MPB",
    image: "/images/varios2.jpg",
    width: 2480,
    height: 3507,
    alt: "Capa do Songbook 2 de Vários Artistas Brasileiros, com moldura verde",
  },
];

function BookCard({ book, group, className = "" }: { book: Book; group: string; className?: string }) {
  const subject = encodeURIComponent(`Songbook – ${group} – ${book.title}`);

  return (
    <article className={className}>
      <div className="overflow-hidden bg-white shadow-[0_30px_50px_-30px_rgba(17,17,17,0.45)]">
        <Image
          src={book.image}
          alt={book.alt}
          width={book.width}
          height={book.height}
          sizes="(min-width: 768px) 28vw, 80vw"
          className="h-auto w-full transition-transform duration-1200 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-[1.04]"
        />
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4 text-[0.85rem] md:text-[clamp(0.8rem,0.95vw,1rem)]">
        <div>
          <h4 className="font-bold">{book.title}</h4>
          <p className="font-light">{book.detail}</p>
        </div>
        <a
          href={`mailto:${EMAIL}?subject=${subject}`}
          className="link-line shrink-0 font-medium"
        >
          Solicitar →
        </a>
      </div>
    </article>
  );
}

export default function Songbooks() {
  return (
    <section
      id="songbooks"
      className="bg-cream px-[4vw] pt-[22vw] pb-[16vw] md:px-[3.5vw] md:pt-[12vw] md:pb-[10vw]"
    >
      {/* cabeçalho da seção */}
      <div className="flex flex-col md:flex-row md:items-end md:justify-between">
        <RevealText
          as="h2"
          className="text-[clamp(3.2rem,15vw,5rem)] font-light leading-[0.92] tracking-[-0.01em] md:text-[clamp(3.5rem,9.2vw,10rem)]"
        >
          Songbooks
        </RevealText>
        <p className="mt-6 text-[1.1rem] font-light leading-[1.3] md:mt-0 md:mb-[1.2vw] md:max-w-[20ch] md:text-right md:text-[clamp(1.1rem,1.7vw,2rem)]">
          Transcrições e diagramas de acordes para violão
        </p>
      </div>

      <hr className="mt-10 border-ink/80 md:mt-[3vw]" />

      {/* ---------- I · João Gilberto ---------- */}
      <div className="mt-10 md:mt-[3vw]">
        <div className="flex items-baseline gap-4 md:gap-[1.2vw]">
          <span className="text-[0.8rem] font-bold md:text-[clamp(0.8rem,1vw,1.1rem)]">
            I
          </span>
          <RevealText
            as="h3"
            className="text-[2rem] font-light leading-none md:text-[clamp(2rem,4vw,4.5rem)]"
          >
            João Gilberto
          </RevealText>
        </div>
        <p className="mt-3 max-w-[38ch] text-[0.95rem] md:mt-[0.8vw] md:ml-[2.6vw] md:text-lg 2xl:text-[clamp(0.9rem,1.02vw,1.15rem)]">
          Três songbooks dedicados às interpretações e composições do mestre.
        </p>

        <div className="mt-10 grid grid-cols-1 gap-12 md:mt-[4vw] md:grid-cols-3 md:gap-[2.4vw]">
          {joao.map((b, i) => (
            <BookCard
              key={b.image}
              book={b}
              group="João Gilberto"
              className={
                i === 1
                  ? "md:mt-[5vw]"
                  : i === 2
                    ? "md:mt-[10vw]"
                    : ""
              }
            />
          ))}
        </div>
      </div>

      {/* ---------- II · Vários Artistas ---------- */}
      <div className="mt-[22vw] md:mt-[14vw]">
        <hr className="border-ink/80" />
        <div className="mt-10 grid grid-cols-1 gap-12 md:mt-[3vw] md:grid-cols-3 md:gap-[2.4vw]">
          <div>
            <div className="flex items-baseline gap-4 md:gap-[1.2vw]">
              <span className="text-[0.8rem] font-bold md:text-[clamp(0.8rem,1vw,1.1rem)]">
                II
              </span>
              <RevealText
                as="h3"
                className="text-[2rem] font-light leading-[1.02] md:text-[clamp(2rem,3.4vw,4rem)]"
              >
                Vários Artistas Brasileiros
              </RevealText>
            </div>
            <p className="mt-3 max-w-[30ch] text-[0.95rem] md:mt-[1vw] md:ml-[2.6vw] md:text-lg 2xl:text-[clamp(0.9rem,1.02vw,1.15rem)]">
              Dois songbooks reunindo grandes nomes da Música Brasileira, com 60
              músicas da MPB cada.
            </p>
          </div>

          {varios.map((b, i) => (
            <BookCard
              key={b.image}
              book={b}
              group="Vários Artistas Brasileiros"
              className={i === 1 ? "md:mt-[5vw]" : ""}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
