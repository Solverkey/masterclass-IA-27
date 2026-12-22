import HeroVisual from "@/components/HeroVisual";
import ReservaForm from "@/components/ReservaForm";
import { getMasterclass } from "@/lib/masterclass";

function Logo({ className }: { className?: string }) {
  return (
    <img
      className={className}
      src="/logo-circular-universe-light.png"
      alt="Circular Universe"
    />
  );
}

export default async function Home() {
  const contenido = await getMasterclass();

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

          <div className="infoWrap">
            <div className="info">
              <div className="infoCell">
                <span className="infoLabel">Cuándo</span>
                <span className="infoValue">{contenido.cuando}</span>
              </div>
              <div className="infoCell">
                <span className="infoLabel">Hora</span>
                <span className="infoValue">{contenido.hora}</span>
              </div>
              <div className="infoCell">
                <span className="infoLabel">Duración</span>
                <span className="infoValue">{contenido.duracion}</span>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main>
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
              <div className="reservaMap">
                <iframe
                  title="Mapa del Edificio Circular Universe"
                  src="https://maps.google.com/maps?q=42.461549,-2.475453&z=16&hl=es&output=embed"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
                <a
                  className="reservaMapLink"
                  href="https://www.google.com/maps/search/?api=1&query=Edificio+Circular+Universe+Calle+Valdegastea+2+Logro%C3%B1o"
                  target="_blank"
                  rel="noreferrer"
                >
                  Cómo llegar
                </a>
              </div>
            </div>
            <ReservaForm />
          </div>
        </section>

        <section className="section">
          <div className="wrap stack">
            <div className="sectionHead">
              <p className="eyebrow onLight">Qué te vas a llevar</p>
              <h2>Menos horas en lo repetitivo. Más en lo importante.</h2>
            </div>
            <div className="cards">
              {contenido.beneficios.map((b, i) => (
                <article className="card" key={b.titulo}>
                  <span className="num">{String(i + 1).padStart(2, "0")}</span>
                  <h3>{b.titulo}</h3>
                  <p>{b.texto}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="section section--speaker">
          <div className="wrap">
            <div className="speaker">
              <img
                className="avatar"
                src="/david-olivan-avatar.jpg"
                alt={`${contenido.ponenteNombre}, CEO de Solverkey`}
                width={160}
                height={160}
              />
              <div className="speakerText">
                <p className="eyebrow onLight">Te lo cuenta</p>
                <h3>{contenido.ponenteNombre}</h3>
                <p className="muted">{contenido.ponenteDescripcion}</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="wrap footerInner">
          <Logo className="footerLogo" />
          <img
            className="footerLogos"
            src="/logos-grupo-white.png"
            alt="IR Soluciones, Spiral, Solverkey y Vecoen"
          />
          <span>© 2026 Circular Universe</span>
        </div>
      </footer>
    </>
  );
}
