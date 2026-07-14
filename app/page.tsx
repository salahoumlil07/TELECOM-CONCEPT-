const services = [
  {
    title: "Standards telephoniques",
    text: "Installation et configuration de solutions classiques et IP pour une communication claire et stable.",
  },
  {
    title: "Reseaux informatiques",
    text: "Cablage, baies, dessertes, colonnes montantes et mise en service pour bureaux, immeubles et sites professionnels.",
  },
  {
    title: "Video surveillance",
    text: "Cameras, enregistreurs, acces a distance et architecture adaptee aux commerces, residences et entreprises.",
  },
  {
    title: "Controle d'acces",
    text: "Badges, lecteurs, portes securisees, alarmes et detection intrusion pour proteger les zones sensibles.",
  },
  {
    title: "Detection incendie",
    text: "Solutions de securite incendie, alerte, sonorisation et integration avec les contraintes du batiment.",
  },
  {
    title: "Genie civil",
    text: "Preparation terrain, passage de gaines, coordination chantier et execution propre pour infrastructures telecom.",
  },
];

const stats = [
  ["Telecom", "reseaux, telephonie et IP"],
  ["Securite", "surveillance, intrusion, acces"],
  ["Intervention", "projets professionnels et residentiels"],
];

const process = [
  "Diagnostic du besoin et visite technique",
  "Architecture claire avec materiel adapte",
  "Installation propre et tests de fonctionnement",
  "Support apres mise en service",
];

export default function Home() {
  return (
    <main>
      <section className="hero" id="accueil">
        <nav className="nav" aria-label="Navigation principale">
          <a className="brand" href="#accueil" aria-label="Telecom Concept accueil">
            <span className="brand-mark">TC</span>
            <span>
              <strong>Telecom Concept</strong>
              <small>Telecom - Securite - Reseaux</small>
            </span>
          </a>
          <div className="nav-links">
            <a href="#services">Services</a>
            <a href="#methode">Methode</a>
            <a href="#contact">Contact</a>
          </div>
        </nav>

        <div className="hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Installateur telecom & securite pour vos projets</p>
            <h1>Des infrastructures fiables pour connecter, proteger et moderniser vos espaces.</h1>
            <p className="hero-text">
              Telecom Concept accompagne les entreprises, commerces, residences et chantiers avec des solutions de telephonie, reseaux informatiques, videosurveillance, alarme, controle d'acces et detection incendie.
            </p>
            <div className="hero-actions">
              <a className="button primary" href="tel:+212676210049">Appeler maintenant</a>
              <a className="button secondary" href="https://wa.me/212676210049">Demander un devis</a>
            </div>
            <div className="trust-row" aria-label="Points forts">
              {stats.map(([label, text]) => (
                <div key={label}>
                  <strong>{label}</strong>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="hero-panel" aria-label="Solutions Telecom Concept">
            <img src="/telecom-concept-hero.png" alt="Infrastructure telecom, controle d'acces et video surveillance" />
            <div className="signal-card">
              <span>Intervention</span>
              <strong>Selon votre projet</strong>
            </div>
          </div>
        </div>
      </section>

      <section className="section intro">
        <div>
          <p className="eyebrow">Pourquoi Telecom Concept</p>
          <h2>Un seul partenaire pour les reseaux, la securite et les installations techniques.</h2>
        </div>
        <p>
          Dirigee par Oumlil Abderrazak, l'equipe intervient avec une approche terrain: comprendre le site, choisir le bon materiel, installer proprement, tester chaque point et livrer une solution durable.
        </p>
      </section>

      <section className="section services" id="services">
        <div className="section-heading">
          <p className="eyebrow">Nos expertises</p>
          <h2>Des services essentiels pour des batiments connectes et securises.</h2>
        </div>
        <div className="service-grid">
          {services.map((service, index) => (
            <article className="service-card" key={service.title}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <h3>{service.title}</h3>
              <p>{service.text}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section method" id="methode">
        <div className="method-copy">
          <p className="eyebrow">Methode de travail</p>
          <h2>Une execution serieuse, du premier appel jusqu'a la mise en service.</h2>
          <p>
            Chaque projet est pense pour eviter les mauvaises surprises: besoins clarifies, chantier organise, materiel coherent et resultat verifie avant livraison.
          </p>
        </div>
        <div className="timeline">
          {process.map((item, index) => (
            <div className="timeline-item" key={item}>
              <span>{index + 1}</span>
              <p>{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cta" id="contact">
        <div>
          <p className="eyebrow">Votre projet commence ici</p>
          <h2>Besoin d'une installation telecom, reseau ou securite?</h2>
          <p>
            Contactez Telecom Concept pour une intervention professionnelle adaptee a votre site.
          </p>
        </div>
        <div className="contact-card">
          <h3>Telecom Concept</h3>
          <a href="tel:+212676210049">GSM: 06 76 21 00 49</a>
          <a href="tel:+212522768789">Tel: 05 22 76 87 89</a>
          <a href="tel:+212522767358">Tel: 05 22 76 73 58</a>
          <a href="mailto:telekomconcept@gmail.com">telekomconcept@gmail.com</a>
          <p>Bd. Moulay Med Baamrani, Res. Al Mabrouk, Imm. 11-12, Appt. N 1, Bernoussi, Casablanca</p>
        </div>
      </section>
    </main>
  );
}
