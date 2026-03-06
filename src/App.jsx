import { useEffect, useRef, useState } from 'react'
import './App.css'

import heroImg from './assets/hero.webp'
import linhaEstesiaImg from './assets/LINHA ESTESIA.png'
import logoSvg from './assets/indusparquet.svg'
import imagem1 from './assets/imagem1.png'
import imagem3 from './assets/imagem3.png'
import memoriaImg from './assets/floresta.jpg'
import ritmoImg from './assets/toco.jpg'
import percepcaoImg from './assets/tronco.jpg'
import integracaoImg from './assets/tesoura.jpg'
import apoioBg from './assets/apoio-bg.jpg'
import compA from './assets/COMPOSIÇÃO A.jpeg'
import compB from './assets/COMPOSIÇÃO B.jpeg'
import compC from './assets/COMPOSIÇÃO C.jpeg'
import estesia from './assets/estesia.jpeg'

function useInView(threshold = 0.15) {
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setInView(true) },
      { threshold }
    )
    if (ref.current) observer.observe(ref.current)
    return () => observer.disconnect()
  }, [threshold])

  return [ref, inView]
}

const GALLERY = [
  { img: compA, title: 'Composição A', caption: 'Madeira como gesto.' },
  { img: compB, title: 'Composição B', caption: 'A natureza como linguagem.' },
  { img: compC, title: 'Composição C', caption: 'A brasilidade como assinatura.' },
]


function FadeIn({ children, delay = 0, className = '' }) {
  const [ref, inView] = useInView()
  return (
    <div
      ref={ref}
      className={`fade-in ${inView ? 'visible' : ''} ${className}`}
      style={{ transitionDelay: `${delay}ms` }}
    >
      {children}
    </div>
  )
}

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const [activeGallery, setActiveGallery] = useState(0)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll)
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.name && formData.email) setSubmitted(true)
  }

  return (
    <div className="app">

      {/* NAV */}
      <nav className={`nav ${scrolled ? 'nav-scrolled' : ''}`}>
        <div className="nav-inner">
          <a href="https://grupoindusparquet.com.br/" target="_blank" rel="noopener noreferrer">
            <img src={logoSvg} alt="Indusparquet" className="nav-logo" />
          </a>
          <button className="nav-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            <span /><span /><span />
          </button>
          <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <li><a href="#manifesto" onClick={() => setMenuOpen(false)}>Manifesto</a></li>
            <li><a href="#projeto" onClick={() => setMenuOpen(false)}>O Projeto</a></li>
            <li><a href="#collab" onClick={() => setMenuOpen(false)} className="nav-cta">Collab</a></li>
          </ul>
        </div>
      </nav>

      {/* SEÇÃO 1 — HERO */}
      <section className="hero">
        <div className="hero-bg" style={{ backgroundImage: `url(${heroImg})` }} />
        <div className="hero-overlay" />
        <div className="hero-content container">
          <FadeIn delay={100}>
          </FadeIn>
          <FadeIn delay={260}>
            <img src={linhaEstesiaImg} alt="Linha Estesia" className="hero-title-img" />
          </FadeIn>
          <FadeIn delay={460}>
            <p className="hero-subtitle">
              Quando a madeira deixa de ser superfície<br />
              e passa a ser linguagem sensorial.
            </p>
          </FadeIn>
          <FadeIn delay={660}>
          </FadeIn>
        </div>
        <div className="hero-scroll-hint">
          <span className="scroll-line" />
        </div>
      </section>

      {/* SEÇÃO 2 — MANIFESTO */}
      <section id="manifesto" className="manifesto">
        <div className="manifesto-inner">
          <div className="manifesto-left">
            <div className="manifesto-label">
              <span className="manifesto-label-line" />
              <span>Manifesto</span>
            </div>
          </div>
          <div className="manifesto-right">
            <FadeIn delay={0}>
              <p className="manifesto-line">Há marcas que produzem madeira.</p>
            </FadeIn>
            <FadeIn delay={160}>
              <p className="manifesto-line">E há marcas que transformam</p>
            </FadeIn>
            <FadeIn delay={310}>
              <p className="manifesto-line manifesto-line--accent">madeira em linguagem.</p>
            </FadeIn>
            <FadeIn delay={540}>
              <p className="manifesto-footnote">
                A Linha Estesia nasce desse princípio.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* PANELS 
      <div className="panels">
        {[
          { img: memoriaImg,    label: 'Origem'    },
          { img: ritmoImg,      label: 'Memória'      },
          { img: percepcaoImg,  label: 'Nuance'  },
          { img: integracaoImg, label: 'Exclusividade' },
        ].map(({ img, label }) => (
          <div className="panel" key={label}>
            <div className="panel-bg" style={{ backgroundImage: `url(${img})` }} />
            <div className="panel-overlay" />
            <span className="panel-label">{label}</span>
          </div>
        ))}
      </div>
*/}
      {/* SEÇÃO 3 — O QUE É ESTESIA */}
      <section className="what-is">
        <div className="container what-is-grid">
          <div className="what-is-text">
            <FadeIn>
              <p className="what-is-eyebrow">O que é</p>
              <h2 className="section-title">
                Estesia?<br />

              </h2>
            </FadeIn>
            <FadeIn delay={150}>
              <p className="body-text">
                Estesia é percepção antes da palavra.  É sensação. É a madeira atuando como elemento arquitetônico ativo, criando atmosfera, identidade e permanência.
              </p>
              <p className="body-text">
                Nada é excessivo. Cada desenho tem intenção.
                Cada detalhe respeita a origem.
              </p>
            </FadeIn>
          </div>
          <FadeIn delay={200} className="what-is-image">
            <img src={imagem1} alt="Piso Linha Estesia — detalhe do piso espinha de peixe" loading="lazy" />
          </FadeIn>
        </div>
      </section>

      {/* SEÇÃO 4 — O PROJETO */}
      <section id="projeto" className="pillars">
        <div className="container">
          <div className="pillars-header">
            <FadeIn>
              <h2 className="section-title">
                Um projeto<br />pensado para<br />crescer.
              </h2>
            </FadeIn>
            <FadeIn delay={100}>
              <p className="pillars-intro">
                A Linha Estesia é a celebração do design como experiência sensorial. É o momento em que a madeira deixa de ocupar o espaço, e passa a defini-lo. E é dentro desse território de criação que nasceram as collabs. Artistas, arquitetos e criadores que expandem o diálogo da madeira com o mundo.
              </p>
            </FadeIn>
          </div>
          <div className="pillars-grid">
            {[
              {
                num: '01',
                title: 'Natureza como linguagem',
                text: 'A madeira como matéria-prima respeitada em sua essência e origem.',
              },
              {
                num: '02',
                title: 'Design autoral',
                text: 'Colaborações com nomes relevantes da arquitetura e design brasileiro.',
              },
              {
                num: '03',
                title: 'Projeto contínuo',
                text: 'Novas collabs, novas coleções. A Estesia é um conceito em expansão.',
              },
            ].map((p, i) => (
              <FadeIn key={p.num} delay={i * 100}>
                <div className="pillar-card">
                  <span className="pillar-num">{p.num}</span>
                  <h3 className="pillar-title">{p.title}</h3>
                  <p className="pillar-text">{p.text}</p>
                </div>
              </FadeIn>
            ))}
          </div>
        </div>
      </section>

      {/* SEÇÃO 5 — PRIMEIRA COLLAB */}
      <section id="collab" className="collab">
        <div className="collab-grid">
          <div className="collab-visual">
            <img src={estesia} alt="Ambiente com piso Estesia — Collab Felipe Caboclo" loading="lazy" />
          </div>
          <div className="collab-text">
            <FadeIn>
              <span className="tag">Collab #01</span>
              <h2 className="collab-name">Felipe<br />Caboclo</h2>
              <p className="collab-subtitle">Matéria em ritmo, luz e profundidade.</p>
              <p className="body-text">
                A primeira colaboração é com Felipe Caboclo, que transforma a matéria em ritmo, luz e profundidade através de ripados autorais para paredes. Um encontro entre precisão arquitetônica e sensibilidade estética.
              </p>
            </FadeIn>
          </div>
        </div>
      </section>

      <section className="conceito container">
        <div className="conceito-header">
          <FadeIn>
            <h2 className="section-title">
              O conceito<br /> por trás da <br />criação.
            </h2>
          </FadeIn>
          <FadeIn delay={100}>
            <p className="conceito-intro">
              Inspirado nas texturas e nos movimentos da natureza brasileira, o ripado transforma a irregularidade das cascas das árvores em linguagem arquitetônica. Variações de alturas e espaçamentos criam jogos de luz e sombra que revelam uma superfície orgânica e contemporânea, onde técnica, matéria e sensibilidade autoral se encontram.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* GALLERY */}
      <section className="gallery-split">
        <div className="gallery-main">
          <img
            key={activeGallery}
            src={GALLERY[activeGallery].img}
            alt={GALLERY[activeGallery].caption}
            className="gallery-main-img"
          />
          <div className="gallery-main-caption">
            <p className="gallery-main-title">{GALLERY[activeGallery].title}</p>
            <span>{GALLERY[activeGallery].caption}</span>
          </div>
        </div>
        <div className="gallery-previews">
          {GALLERY.map((item, i) => i !== activeGallery && (
            <div
              key={i}
              className="gallery-preview"
              onClick={() => setActiveGallery(i)}
            >
              <img src={item.img} alt={item.caption} className="gallery-preview-img" />
              <span className="gallery-preview-title">{item.title}</span>
            </div>
          ))}
        </div>
      </section>

      {/* SEÇÃO 6 — PRÓXIMAS COLLABS */}
      <section id="contato" className="next-collabs">
        <div className="container next-collabs-inner">
          <FadeIn>
            <h2 className="section-title">E novas collabs<br />ainda virão.</h2>
          </FadeIn>
          <FadeIn delay={200}>
          </FadeIn>
        </div>
      </section>

      {/* SEÇÃO 7+8 — SOBRE / CTA FINAL */}
      <section className="about-cta">
        <div className="about-cta-bg">
          <img src={compC} alt="" aria-hidden="true" />
        </div>
        <div className="about-cta-overlay" />
        <div className="about-cta-inner container">
          <FadeIn>
            <span className="about-label">Indusparquet</span>
            <h2 className="about-title">
              A madeira como <em>gesto.</em><br />
              A natureza como <em>linguagem.</em><br />
              A brasilidade como <em>assinatura.</em>
            </h2>
            <p className="about-quote">
              A Linha Estesia carrega a assinatura Indusparquet:
              excelência técnica, respeito à natureza
              e um olhar sensível para o jeito de criar.
            </p>
          </FadeIn>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <div className="footer-inner">
          <img src={logoSvg} alt="Indusparquet" className="footer-logo" />
          <div className="footer-socials">
            <a href="https://grupoindusparquet.com.br/" target="_blank" rel="noopener noreferrer" className="footer-social-link">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="12" cy="12" r="10" />
                <line x1="2" y1="12" x2="22" y2="12" />
                <path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
              </svg>
            </a>
            <a href="https://www.instagram.com/grupoindusparquet/" target="_blank" rel="noopener noreferrer" className="footer-social-link">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                <circle cx="12" cy="12" r="4" />
                <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
              </svg>
            </a>
            <a href="https://www.facebook.com/grupoindusparquet/?locale=pt_BR" target="_blank" rel="noopener noreferrer" className="footer-social-link">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
              </svg>
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <span>Desenvolvido por <a href="https://iblanco.com.br">Iblanco</a></span>
        </div>
      </footer>
    </div>
  )
}
