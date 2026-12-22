import HeroVisual from "@/components/HeroVisual";
import ReservaForm from "@/components/ReservaForm";
import { BENEFICIOS, EVENTO, PROGRAMA } from "@/lib/evento";

function Logo({ className }: { className?: string }) {
  return (
    <img
      className={className}
      src="/logo-circular-universe-light.png"
      alt="Circular Universe"
    />
  );
}

export default function Home() {
  return (
    <>
      <header className="header">
        <div className="wrap">
          <nav className="nav">
            <a href="#top" className="logo" aria-label="Circular Universe">
              <Logo />
            </a>
            <a href="#reserva" className="navBtn">
              Reservar plaza
            </a>
          </nav>

          <div id="top" className="hero">
            <div className="heroText">
              <p className="eyebrow onDark">Tu regalo de Navidad</p>
              <h1>
                Una masterclass de IA para ganar <span className="hl">tiempo.</span>
              </h1>
              <p className="lead">
                Te invitamos a una sesión práctica en nuestra oficina de Logroño
                para descubrir cómo la IA puede encargarse de lo repetitivo, y
                tú, dedicar más horas a lo que de verdad importa.
              </p>
              <div className="ctaRow">
                <a className="btn" href="#reserva">
                  Reservar mi plaza
                </a>
                <span className="ctaNote">Gratuita · Plazas limitadas</span>
              </div>
            </div>
            <div className="heroArt">
              <div className="art">
                <HeroVisual />
              </div>
            </div>
          </div>

          <div className="info">
            <div className="infoCell">
              <span className="infoLabel">Cuándo</span>
              <span className="infoValue">{EVENTO.cuando}</span>
            </div>
            <div className="infoCell">
              <span className="infoLabel">Hora</span>
              <span className="infoValue">{EVENTO.hora}</span>
            </div>
            <div className="infoCell">
              <span className="infoLabel">Dónde</span>
              <span className="infoValue">{EVENTO.lugar}</span>
            </div>
            <div className="infoCell">
              <span className="infoLabel">Duración</span>
              <span className="infoValue">{EVENTO.duracion}</span>
            </div>
          </div>
        </div>
      </header>

      <main>
        <section className="section section--first">
          <div className="wrap stack">
            <div className="sectionHead">
              <p className="eyebrow onLight">Qué te vas a llevar</p>
              <h2>Menos horas en lo repetitivo. Más en lo importante.</h2>
            </div>
            <div className="cards">
              {BENEFICIOS.map((b, i) => (
                <article className="card" key={b.titulo}>
                  <span className="num">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{b.titulo}</h3>
                  <p>{b.texto}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section">
          <div className="wrap agenda">
            <div className="agendaIntro">
              <p className="eyebrow onLight">Cómo será la sesión</p>
              <h2>Poca teoría. Mucha práctica.</h2>
              <p className="muted">
                Una sesión pensada para que salgas con algo que puedes probar el
                mismo lunes. Programa por confirmar.
              </p>
            </div>
            <ol className="agendaList">
              {PROGRAMA.map((p, i) => (
                <li className="agendaItem" key={i}>
                  <span className="time">{p.hora}</span>
                  <div>
                    <h3>{p.titulo}</h3>
                    <p>{p.texto}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="section section--speaker">
          <div className="wrap">
            <div className="speaker">
              <img
                className="avatar"
                src="/david-olivan-avatar.jpg"
                alt="David Olivan, CEO de Solverkey"
                width={160}
                height={160}
              />
              <div className="speakerText">
                <p className="eyebrow onLight">Te lo cuenta</p>
                <h3>{EVENTO.ponente.nombre}</h3>
                <p className="muted">{EVENTO.ponente.descripcion}</p>
              </div>
            </div>
          </div>
        </section>

        <section id="reserva" className="section section--reserva">
          <div className="wrap reserva">
            <div className="reservaIntro">
              <p className="eyebrow">Inscripción</p>
              <h2>
                Reserva tu <span className="hl">plaza</span>
              </h2>
              <p className="lead">
                Rellena el formulario y te confirmaremos la plaza por email. Es
                gratuita y las plazas son limitadas, así que te recomendamos no
                dejarlo para mañana.
              </p>
            </div>
            <ReservaForm />
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footerInner">
          <Logo className="footerLogo" />
          <span>{EVENTO.direccion}</span>
          <span>© 2026 Circular Universe</span>
        </div>
      </footer>
    </>
  );
}
