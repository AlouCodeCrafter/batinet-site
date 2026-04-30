import styles from './Testimonials.module.css'

const testimonials = [
  {
    initials: 'AM',
    name: 'Amadou M.',
    role: 'Directeur, PME Dakar',
    text: '"BATINET a réalisé la rénovation complète de nos bureaux à Dakar. Travail soigné, délais respectés et équipe très professionnelle. Je recommande vivement !"',
  },
  {
    initials: 'FD',
    name: 'Fatou D.',
    role: 'Particulier, Parcelles Assainies',
    text: '"Service de déménagement impeccable. L\'équipe est arrivée à l\'heure, tout a été emballé avec soin. Aucun casse, livraison parfaite. Merci BATINET !"',
  },
  {
    initials: 'IB',
    name: 'Ibrahim B.',
    role: 'Gérant, Résidence Plateau',
    text: '"Leur service de nettoyage est top ! Nos locaux sont impeccables chaque matin. Le rapport qualité-prix est excellent. On renouvelle le contrat sans hésiter."',
  },
]

export default function Testimonials() {
  return (
    <section id="temoignages" className={styles.section}>
      <div className="container">
        <div className="text-center">
          <div className="section-label">Ils nous font confiance</div>
          <h2 className="section-title">Ce que disent nos clients</h2>
          <p className="section-sub">La satisfaction de nos clients est notre meilleure carte de visite.</p>
        </div>
        <div className={styles.grid}>
          {testimonials.map(t => (
            <div key={t.name} className={styles.card}>
              <div className={styles.stars}>★★★★★</div>
              <p>{t.text}</p>
              <div className={styles.author}>
                <div className={styles.avatar}>{t.initials}</div>
                <div>
                  <strong>{t.name}</strong>
                  <span>{t.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
