"use client";

import { Fragment, useEffect, useRef, useState, type ElementType } from "react";

type RevealTextProps = {
  children: string;
  /** tag renderizada (h1, h2, p...) */
  as?: ElementType;
  className?: string;
  /** atraso inicial em ms */
  delay?: number;
  /** intervalo entre palavras em ms */
  stagger?: number;
  /** cada palavra em sua própria linha (como o título do hero) */
  block?: boolean;
};

/**
 * Reveal palavra por palavra: cada palavra sobe de dentro de uma máscara
 * (overflow hidden) com leve rotação, disparado quando entra na viewport.
 */
export default function RevealText({
  children,
  as: Tag = "span",
  className = "",
  delay = 0,
  stagger = 80,
  block = false,
}: RevealTextProps) {
  const ref = useRef<HTMLElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          io.disconnect();
        }
      },
      { threshold: 0.2, rootMargin: "0px 0px -6% 0px" },
    );

    io.observe(el);
    return () => io.disconnect();
  }, []);

  const words = children.split(" ");

  return (
    <Tag
      ref={ref}
      aria-label={children}
      data-revealed={revealed}
      className={className}
    >
      {words.map((word, i) => (
        <Fragment key={`${word}-${i}`}>
          <span
            aria-hidden="true"
            className={`reveal-mask ${block ? "block" : "inline-block"}`}
          >
            <span
              className="reveal-word"
              style={{ transitionDelay: `${delay + i * stagger}ms` }}
            >
              {word}
            </span>
          </span>
          {!block && i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}
