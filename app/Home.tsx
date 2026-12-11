'use client';

import { useEffect, useState } from "react";

const CHECKOUT_URL = "https://pay.hotmart.com/J104723641E?bid=1796958686633";
const HOTMART_IMAGE = "/hero-karina.webp";
const HOTMART_SECOND_IMAGE = "/karina-foto.webp";
const YOUTUBE_ID = "xTZa2C1x6t4";
const YOUTUBE_THUMB = `https://i.ytimg.com/vi/${YOUTUBE_ID}/hqdefault.jpg`;

function Countdown() {
  const [remaining, setRemaining] = useState(15 * 60);

  useEffect(() => {
    const end = Date.now() + 15 * 60 * 1000;
    const update = () => setRemaining(Math.max(0, Math.ceil((end - Date.now()) / 1000)));
    update();
    const timer = window.setInterval(() => {
      update();
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;
  return (
    <div className="countdown" aria-label="Contador regressivo da oferta">
      <span><strong>{String(minutes).padStart(2, "0")}</strong><small>min</small></span>
      <i>:</i>
      <span><strong>{String(seconds).padStart(2, "0")}</strong><small>seg</small></span>
    </div>
  );
}

function YoutubeLite() {
  const [playing, setPlaying] = useState(false);
  if (playing) {
    return (
      <iframe
        src={`https://www.youtube.com/embed/${YOUTUBE_ID}?autoplay=1&rel=0`}
        title="Conteúdo de Karina Souza sobre manicure"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    );
  }
  return (
    <button
      type="button"
      className="youtube-lite"
      onClick={() => setPlaying(true)}
      aria-label="Assistir vídeo de Karina Souza sobre manicure"
    >
      <img src={YOUTUBE_THUMB} alt="" loading="lazy" />
      <span className="youtube-play" aria-hidden="true" />
    </button>
  );
}

const techniques = [
  ["01", "Fibra de vidro", "Resistência e naturalidade, com selagem perfeita e acabamento que não trinca."],
  ["02", "Soft gel", "A técnica mais rápida para atender mais clientes com durabilidade extrema."],
  ["03", "Molde F1", "O queridinho da simetria: unhas niveladas com quase nada de lixamento."],
];

export default function Home() {
  return (
    <main className="site-shell">
      <header className="site-header reveal">
        <a className="brand" href="#top" aria-label="Studio Karina Souza"><span>studio</span><b>Karina Souza</b></a>
        <nav><a href="#conteudo">O curso</a><a href="#karina">Sobre a Karina</a><a href="#video">Aula e inspiração</a></nav>
        <a className="header-cta" data-cta="principal" href={CHECKOUT_URL}>Quero começar <span>↗</span></a>
      </header>
      <div className="urgency-bar" role="status" aria-live="polite"><div className="urgency-inner"><span className="urgency-message"><span className="pulse-dot" />A promoção desta visita termina em:</span><Countdown /><span className="urgency-note">Garanta o acesso antes que a condição especial acabe.</span></div></div>

      <section className="hero" id="top">
        <div className="hero-copy reveal">
          <p className="eyebrow">Psicóloga das unhas</p>
          <h1>Unhas lindas.<br /><em>Profissão</em> possível.</h1>
          <p className="hero-text">Aprenda alongamento do zero e domine as técnicas que mais valorizam seu trabalho na mesa.</p>
          <a className="pill-button" data-cta="principal" href={CHECKOUT_URL}>Quero ser uma manicure confiante <span>↗</span></a>
          <p className="microcopy">Curso online · acesso imediato · certificado digital</p>
        </div>
        <div className="hero-art reveal delay-1">
          <div className="art-disc" />
          <img src={HOTMART_IMAGE} alt="Imagem original do curso Manicure Confiante" fetchPriority="high" />
        </div>
      </section>

      <div className="marquee" aria-label="Técnicas do curso">
        <div className="marquee-track">{[...techniques, ...techniques, ...techniques, ...techniques].map(([number, title], index) => <span key={`${title}-${index}`}><b>{number}</b>{title}</span>)}</div>
      </div>

      <section className="content-section" id="conteudo">
        <div className="section-intro"><p className="eyebrow">Sobre o conteúdo</p><h2>Três técnicas.<br />Uma nova fase.</h2><p>Domine as três técnicas que mais faturam e pare de perder clientes por não oferecer o acabamento que elas procuram.</p></div>
        <div className="technique-grid">{techniques.map(([number, title, text]) => <article className="technique-card" key={title}><small>{number}</small><h3>{title}</h3><p>{text}</p></article>)}</div>
      </section>

      <section className="video-section" id="video">
        <div className="video-copy"><p className="eyebrow">Veja de perto</p><h2>Conheça o universo da Karina.</h2><p>Um pouco da rotina, dos materiais e do cuidado que fazem parte de uma unha de alto padrão.</p><a href={CHECKOUT_URL} className="text-link">Quero aprender com a Karina <span>↗</span></a></div>
        <div className="video-frame"><YoutubeLite /></div>
      </section>

      <section className="about-section" id="karina">
        <div className="about-visual"><img src={HOTMART_SECOND_IMAGE} alt="Karina Souza em uma imagem original da página da Hotmart" loading="lazy" /></div>
        <div className="about-copy"><p className="eyebrow">Sobre Karina</p><h2>Experiência que acolhe.<br />Método que transforma.</h2><p>Minha missão vai além de fazer unhas: é elevar a autoestima das minhas clientes e capacitar pessoas a conquistarem independência financeira.</p><p>Com 17 anos de profissão, desenvolvi técnicas que unem durabilidade e naturalidade. Hoje, divido meu tempo entre a mesa e a formação de novas profissionais.</p><div className="about-signature">Karina Souza <span>unhas de alto padrão</span></div></div>
      </section>

      <section className="offer-section" id="oferta">
        <div className="offer-heading"><div className="offer-alert"><span className="pulse-dot" />Atenção: sua condição especial pode acabar logo</div><p className="eyebrow">A sua próxima fase começa aqui</p><h2>Você não precisa<br /><em>começar perfeita.</em></h2><p>Precisa de um passo a passo que faça sentido.</p></div>
        <div className="offer-card"><div className="offer-label">Oferta especial · curso online</div><p className="old-price">de um curso completo para a sua mesa</p><div className="price">R$ <strong>77,90</strong></div><p className="installments">ou em até 11x no cartão</p><a className="offer-button" data-cta="principal" href={CHECKOUT_URL}>Garantir meu acesso agora <span>↗</span></a><div className="objections"><p>✓ Acesso imediato pelo celular ou computador</p><p>✓ Aprenda do zero, mesmo sem experiência</p><p>✓ Certificado digital ao concluir</p><p>✓ 7 dias de garantia incondicional</p></div><div className="guarantee"><b>7 dias</b><span>para decidir com tranquilidade.</span></div></div>
        <div className="offer-footer"><span>Oferta por tempo limitado · acesso imediato</span></div>
      </section>

      <footer className="site-footer"><span>© Studio Karina Souza</span><a href="https://www.instagram.com/vertexxconsulting" target="_blank" rel="noreferrer">Criado por <b>Vertex Consulting</b> ↗</a></footer>
    </main>
  );
}
