import { useEffect, useRef, useState } from 'react'
import './App.css'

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
  const [formData, setFormData] = useState({ name: '', email: '' })
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e) => {
    e.preventDefault()
    if (formData.name && formData.email) setSubmitted(true)
  }

  return (
    <div className="app">
      {/* NAV */}
      <nav className="nav">
        <div className="nav-inner">
          <span className="nav-logo">INDUSPARQUET</span>
          <button className="nav-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Menu">
            <span /><span /><span />
          </button>
          <ul className={`nav-links ${menuOpen ? 'open' : ''}`}>
            <li><a href="#manifesto" onClick={() => setMenuOpen(false)}>Manifesto</a></li>
            <li><a href="#collab" onClick={() => setMenuOpen(false)}>Collab</a></li>
            <li><a href="#projeto" onClick={() => setMenuOpen(false)}>O Projeto</a></li>
            <li><a href="#contato" onClick={() => setMenuOpen(false)} className="nav-cta">Contato</a></li>
          </ul>
        </div>
      </nav>

      {/* SEÇÃO 1 — HERO */}
      <section className="hero">
        <div className="hero-overlay" />
        <div className="hero-content">
          <FadeIn delay={100}>
            <p className="hero-eyebrow">by Indusparquet</p>
          </FadeIn>
          <FadeIn delay={250}>
            <h1 className="hero-title">LINHA<br />ESTESIA</h1>
          </FadeIn>
          <FadeIn delay={450}>
            <p className="hero-subtitle">
              Quando o piso deixa de ser superfície<br />
              e passa a ser linguagem sensorial.
            </p>
          </FadeIn>
          <FadeIn delay={650}>
            <a href="#manifesto" className="btn btn-primary">Explorar a coleção</a>
          </FadeIn>
        </div>
        <div className="hero-scroll-hint">
          <span className="scroll-line" />
        </div>
      </section>

      {/* SEÇÃO 2 — MANIFESTO */}
      <section id="manifesto" className="manifesto">
        <div className="container">
          <FadeIn>
            <p className="manifesto-text">
              Há marcas que produzem madeira.<br />
              E há marcas que transformam madeira em linguagem.<br />
              <br />
              <em>A Linha Estesia by IP nasce desse princípio.</em>
            </p>
          </FadeIn>
        </div>
      </section>

      {/* SEÇÃO 3 — O QUE É ESTESIA */}
      <section className="what-is">
        <div className="container what-is-grid">
          <div className="what-is-text">
            <FadeIn>
              <h2 className="section-title serif">
                Estesia. <em>Substantivo.</em><br />
                Percepção. Sensação. Experiência.
              </h2>
            </FadeIn>
            <FadeIn delay={150}>
              <p className="body-text">
                Estesia é percepção antes da palavra. É sensação.
                É a madeira atuando como elemento arquitetônico ativo,
                criando atmosfera, identidade e permanência.
              </p>
              <p className="body-text">
                Nada é excessivo. Cada desenho tem intenção.
                Cada detalhe respeita a origem.
              </p>
            </FadeIn>
          </div>
          <FadeIn delay={200} className="what-is-image">
            <div className="texture-placeholder">
              <div className="texture-grain" />
              <span className="texture-label">MADEIRA • TEXTURA • GRÃO</span>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* SEÇÃO 4 — O PROJETO */}
      <section id="projeto" className="pillars">
        <div className="container">
          <FadeIn>
            <h2 className="section-title serif centered">Um projeto pensado para crescer.</h2>
          </FadeIn>
          <div className="pillars-grid">
            {[
              {
                icon: '⬡',
                title: 'Natureza como linguagem',
                text: 'A madeira como matéria-prima respeitada em sua essência e origem.',
              },
              {
                icon: '✦',
                title: 'Design autoral',
                text: 'Colaborações com nomes relevantes da arquitetura e design brasileiro.',
              },
              {
                icon: '∞',
                title: 'Projeto contínuo',
                text: 'Novas collabs, novas coleções. A Estesia é um conceito em expansão.',
              },
            ].map((p, i) => (
              <FadeIn key={p.title} delay={i * 120}>
                <div className="pillar-card">
                  <span className="pillar-icon">{p.icon}</span>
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
        <div className="container collab-grid">
          <div className="collab-visual">
            <FadeIn className="collab-tag-wrap">
              <span className="tag">COLLAB #01</span>
            </FadeIn>
            <div className="collab-image-placeholder">
              <div className="collab-image-inner" />
              <span className="collab-image-label">Felipe Caboclo</span>
            </div>
          </div>
          <div className="collab-text">
            <FadeIn>
              <h2 className="collab-name serif">Felipe Caboclo</h2>
              <p className="collab-subtitle serif-italic">Matéria em ritmo, luz e profundidade.</p>
              <p className="body-text">
                A primeira colaboração da Linha Estesia reúne precisão
                arquitetônica e sensibilidade estética em ripados autorais
                para paredes. Um encontro entre a técnica e a poesia do espaço.
              </p>
              <a href="#contato" className="btn btn-outline">Ver a coleção Felipe Caboclo</a>
            </FadeIn>
          </div>
        </div>
      </section>

      {/* SEÇÃO 6 — PRÓXIMAS COLLABS */}
      <section id="contato" className="next-collabs">
        <div className="container next-collabs-inner">
          <FadeIn>
            <h2 className="section-title serif centered">
              E novas collabs criativas<br />ainda virão.
            </h2>
            <p className="body-text centered">
              Acompanhe o projeto Estesia e seja o primeiro<br />
              a conhecer cada nova colaboração.
            </p>
          </FadeIn>
          <FadeIn delay={200}>
            {submitted ? (
              <div className="form-success">
                <span className="form-success-icon">✦</span>
                <p>Obrigado! Você será o primeiro a saber.</p>
              </div>
            ) : (
              <form className="subscribe-form" onSubmit={handleSubmit}>
                <input
                  type="text"
                  placeholder="Seu nome"
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  required
                />
                <input
                  type="email"
                  placeholder="Seu e-mail"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  required
                />
                <button type="submit" className="btn btn-primary">Quero acompanhar</button>
              </form>
            )}
          </FadeIn>
        </div>
      </section>

      {/* SEÇÃO 7 — SOBRE INDUSPARQUET */}
      <section className="about">
        <div className="container about-inner">
          <FadeIn>
            <div className="about-logo">INDUSPARQUET</div>
            <p className="about-text serif-italic">
              "A Linha Estesia carrega a assinatura Indusparquet:<br />
              excelência técnica, respeito à natureza<br />
              e um olhar sensível para o jeito de criar."
            </p>
            <span className="about-seal">Design Brasileiro</span>
          </FadeIn>
        </div>
      </section>

      {/* SEÇÃO 8 — CTA FINAL */}
      <section className="cta-final">
        <div className="container cta-final-inner">
          <FadeIn>
            <h2 className="cta-final-title serif">
              A madeira como gesto.<br />
              A natureza como linguagem.<br />
              A brasilidade como assinatura.
            </h2>
          </FadeIn>
          <FadeIn delay={200}>
            <div className="cta-final-btns">
              <a href="#manifesto" className="btn btn-primary">Explorar a Linha Estesia</a>
              <a href="mailto:contato@indusparquet.com.br" className="btn btn-outline-dark">Falar com um representante</a>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* RODAPÉ */}
      <footer className="footer">
        <div className="container footer-inner">
          <span className="footer-logo">INDUSPARQUET</span>
          <nav className="footer-nav">
            <a href="https://instagram.com/indusparquet" target="_blank" rel="noreferrer">Instagram</a>
            <a href="https://indusparquet.com.br" target="_blank" rel="noreferrer">Site principal</a>
            <a href="mailto:contato@indusparquet.com.br">Contato</a>
          </nav>
          <p className="footer-tagline">Linha Estesia by Indusparquet — Design Autoral Brasileiro</p>
        </div>
      </footer>
    </div>
  )
}
