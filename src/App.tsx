
import { useState } from "react";
import {
  ArrowRight, Heart, Sparkles, ShieldCheck,
  Baby, CalendarDays, BookHeart, Menu, X,
  UserRound, LockKeyhole, Mail, ChevronRight
} from "lucide-react";

export default function App() {
  const [loginOpen, setLoginOpen] = useState(false);
  const [isNewUser, setIsNewUser] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <main className="app-shell">
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="topbar">
        <a className="brand" href="#">
          <span className="brand-icon"><Heart size={22} /></span>
          <span>RAAV<span className="brand-light">Materna</span></span>
        </a>

        <nav className={menuOpen ? "nav-links nav-open" : "nav-links"}>
          <a href="#inicio" onClick={() => setMenuOpen(false)}>Início</a>
          <a href="#jornada" onClick={() => setMenuOpen(false)}>Minha jornada</a>
          <a href="#cuidado" onClick={() => setMenuOpen(false)}>Nosso cuidado</a>
          <button className="mobile-login" onClick={() => setLoginOpen(true)}>
            Entrar
          </button>
        </nav>

        <button className="header-login" onClick={() => setLoginOpen(true)}>
          Acessar minha conta <ArrowRight size={16} />
        </button>

        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <section className="hero" id="inicio">
        <div className="hero-copy">
          <div className="eyebrow">
            <Sparkles size={14} /> TECNOLOGIA COM ACOLHIMENTO
          </div>

          <h1>
            A maternidade é
            <span> uma jornada.</span>
            <em> Você não precisa percorrê-la sozinha.</em>
          </h1>

          <p className="hero-description">
            Um espaço inteligente e acolhedor para acompanhar você,
            seu bebê e cada descoberta dessa transformação.
          </p>

          <div className="hero-actions">
            <button className="primary-button" onClick={() => {
              setIsNewUser(true);
              setLoginOpen(true);
            }}>
              Começar minha jornada <ArrowRight size={18} />
            </button>
            <a className="text-link" href="#cuidado">
              Conhecer a RAAV <ChevronRight size={17} />
            </a>
          </div>

          <div className="trust-row">
            <span><ShieldCheck size={17} /> Cuidado em cada fase</span>
            <span><Heart size={17} /> Feito para acolher</span>
          </div>
        </div>

        <div className="hero-visual">
          <div className="orbit orbit-one" />
          <div className="orbit orbit-two" />

          <div className="doula-stage">
            <div className="doula-glow" />
            <div className="doula-avatar">
              <div className="avatar-hair" />
              <div className="avatar-face">
                <div className="avatar-eyes"><i /><i /></div>
                <div className="avatar-smile" />
              </div>
              <div className="avatar-neck" />
              <div className="avatar-body">
                <Heart size={28} />
              </div>
            </div>
            <div className="stage-base" />
          </div>

          <div className="floating-note note-top">
            <span className="note-icon"><Sparkles size={18} /></span>
            <span><strong>Olá, mamãe!</strong><small>Estou aqui com você.</small></span>
          </div>

          <div className="floating-note note-bottom">
            <span className="note-icon"><Heart size={18} /></span>
            <span><strong>Seu cuidado importa</strong><small>Um passo de cada vez.</small></span>
          </div>

          <div className="visual-caption">
            <span className="online-dot" /> SUA COMPANHEIRA VIRTUAL
          </div>
        </div>
      </section>

      <section className="journey-strip" id="jornada">
        <div>
          <span className="strip-number">01</span>
          <Baby />
          <strong>Descobrir</strong>
          <small>Entenda cada fase da gestação.</small>
        </div>
        <div>
          <span className="strip-number">02</span>
          <Heart />
          <strong>Preparar</strong>
          <small>Organize a chegada do bebê.</small>
        </div>
        <div>
          <span className="strip-number">03</span>
          <BookHeart />
          <strong>Acolher</strong>
          <small>Cuide de você e da sua família.</small>
        </div>
        <div>
          <span className="strip-number">04</span>
          <CalendarDays />
          <strong>Acompanhar</strong>
          <small>Continue após o nascimento.</small>
        </div>
      </section>

      <section className="care-section" id="cuidado">
        <div className="section-heading">
          <span>UM UNIVERSO DE CUIDADO</span>
          <h2>Tudo o que importa, em um só lugar.</h2>
          <p>Conhecimento, organização e acolhimento para acompanhar sua história.</p>
        </div>

        <div className="feature-grid">
          <article className="feature-card">
            <Baby />
            <h3>Meu Bebê</h3>
            <p>Acompanhe o desenvolvimento e as descobertas do seu pequeno.</p>
          </article>
          <article className="feature-card">
            <Heart />
            <h3>Meu Bem-estar</h3>
            <p>Um espaço para reconhecer emoções e cuidar de você.</p>
          </article>
          <article className="feature-card">
            <BookHeart />
            <h3>Minha Jornada</h3>
            <p>Registre momentos e acompanhe sua trajetória.</p>
          </article>
        </div>
      </section>

      <footer className="footer">
        <span>RAAV Materna</span>
        <span>Conhecimento, acolhimento e cuidado.</span>
      </footer>

      {loginOpen && (
        <div className="modal-backdrop" onClick={() => setLoginOpen(false)}>
          <section className="login-panel" onClick={e => e.stopPropagation()}>
            <button className="close-modal" onClick={() => setLoginOpen(false)}>
              <X />
            </button>

            <div className="login-doula">
              <div className="mini-avatar"><Heart /></div>
              <span>DOULA VIRTUAL</span>
            </div>

            <div className="login-welcome">
              <Sparkles size={20} />
              <h2>{isNewUser ? "Que bom ter você aqui!" : "Bem-vinda de volta!"}</h2>
              <p>
                {isNewUser
                  ? "Sou sua companheira nesta jornada. Vamos começar?"
                  : "Vamos continuar sua jornada juntas."}
              </p>
            </div>

            <div className="login-switch">
              <button className={!isNewUser ? "selected" : ""} onClick={() => setIsNewUser(false)}>
                Já tenho conta
              </button>
              <button className={isNewUser ? "selected" : ""} onClick={() => setIsNewUser(true)}>
                Sou nova por aqui
              </button>
            </div>

            <form onSubmit={e => e.preventDefault()}>
              {isNewUser && (
                <label>
                  Como posso chamar você?
                  <span><UserRound size={17} /><input placeholder="Seu nome" /></span>
                </label>
              )}
              <label>
                Seu e-mail
                <span><Mail size={17} /><input type="email" placeholder="voce@email.com" /></span>
              </label>
              <label>
                Sua senha
                <span><LockKeyhole size={17} /><input type="password" placeholder="Digite sua senha" /></span>
              </label>
              <button className="primary-button form-button" type="submit">
                {isNewUser ? "Criar minha conta" : "Entrar na RAAV"}
                <ArrowRight size={17} />
              </button>
            </form>
            <small className="privacy-note"><ShieldCheck size={14} /> Seus dados merecem cuidado e proteção.</small>
          </section>
        </div>
      )}
    </main>
  );
}
