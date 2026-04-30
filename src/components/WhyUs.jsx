import styles from './WhyUs.module.css'

const reasons = [
  { icon: '🎯', title: 'Expertise multidisciplinaire', desc: 'Des équipes formées et expérimentées dans chaque domaine d\'intervention, pour un résultat professionnel garanti.' },
  { icon: '⚡', title: 'Réactivité et disponibilité', desc: 'Intervention rapide, devis gratuit sous 24h, et suivi personnalisé de votre projet du début à la fin.' },
  { icon: '💰', title: 'Prix compétitifs', desc: 'Des tarifs transparents adaptés à votre budget, sans mauvaise surprise, avec un rapport qualité-prix imbattable.' },
  { icon: '🤝', title: 'Un seul interlocuteur', desc: 'Fini les multiples prestataires. BATINET gère tout pour vous, du devis à la livraison finale.' },
]

const stats = [
  ['14+', 'Domaines d\'activité'],
  ['100%', 'Clients satisfaits'],
  ['24h', 'Délai de réponse'],
  ['1', 'Interlocuteur unique'],
]

export default function WhyUs() {
  return (
    <section id="pourquoi" className={styles.section}>
      <div className="container">
        <div className={styles.grid}>
          <div>
            <div className="section-label">Nos atouts</div>
            <h2 className="section-title">Pourquoi choisir BATINET ?</h2>
            <p className="section-sub">Nous ne sommes pas un simple prestataire — nous sommes votre partenaire de confiance pour tous vos projets.</p>
            <div className={styles.list}>
              {reasons.map(r => (
                <div key={r.title} className={styles.item}>
                  <div className={styles.bullet}>{r.icon}</div>
                  <div>
                    <h4>{r.title}</h4>
                    <p>{r.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className={styles.visual}>
            <h3>BATINET en chiffres</h3>
            <div className={styles.statGrid}>
              {stats.map(([val, lbl]) => (
                <div key={lbl} className={styles.stat}>
                  <strong>{val}</strong>
                  <span>{lbl}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
