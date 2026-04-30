import styles from './Hero.module.css'

const cards = [
  { icon: '🏗️', title: 'BTP & Construction', desc: 'Construction, rénovation, maçonnerie, charpente, menuiserie…' },
  { icon: '🚚', title: 'Transport & Déménagement', desc: 'Particuliers et professionnels, emballage, transport clé en main.' },
  { icon: '✨', title: 'Nettoyage Professionnel', desc: 'Bureaux, immeubles, chantiers, vitres, lavage de véhicules.' },
]

export default function Hero() {
  return (
    <section className={styles.hero} id="accueil">
      <div className={styles.accent}></div>
      <div className={styles.accent2}></div>
      <div className={`${styles.inner} container`}>

        <div className={styles.content}>
          <div className={styles.badge}>Dakar, Sénégal</div>
          <h1>
            Votre partenaire<br />
            <span className={styles.highlight}>multiservices</span><br />
            de confiance
          </h1>
          <p>
            BTP, nettoyage, transport, déménagement, électricité, plomberie,
            carrelage, sérigraphie et bien plus encore — tout sous un même toit.
          </p>
          <div className={styles.btns}>
            <a href="#contact" className="btn-primary">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
              </svg>
              Demander un devis gratuit
            </a>
            <a href="#services" className="btn-outline">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 14.5v-9l6 4.5-6 4.5z"/>
              </svg>
              Découvrir nos services
            </a>
          </div>
          <div className={styles.stats}>
            {[['12+','Services offerts'],['100%','Satisfaction'],['24h','Réponse rapide']].map(([val,lbl]) => (
              <div key={lbl} className={styles.stat}>
                <strong>{val}</strong>
                <span>{lbl}</span>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.visual}>
          {cards.map(c => (
            <div key={c.title} className={styles.card}>
              <div className={styles.cardIcon}>{c.icon}</div>
              <h3>{c.title}</h3>
              <p>{c.desc}</p>
            </div>
          ))}
        </div>

      </div>
    </section>
  )
}
