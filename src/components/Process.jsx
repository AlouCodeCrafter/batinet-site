import styles from './Process.module.css'

const steps = [
  { num: '1', title: 'Contactez-nous', desc: 'Appelez-nous, écrivez-nous ou remplissez le formulaire. Nous répondons dans les 24h.' },
  { num: '2', title: 'Évaluation gratuite', desc: 'Nous analysons votre besoin et vous proposons un devis détaillé et transparent, sans engagement.' },
  { num: '3', title: 'Planification', desc: 'Nous planifions l\'intervention aux dates qui vous conviennent, avec les bonnes équipes.' },
  { num: '4', title: 'Réalisation', desc: 'Nos experts interviennent avec soin, dans les délais convenus et selon vos exigences.' },
  { num: '5', title: 'Livraison & Suivi', desc: 'Nous livrons votre projet et assurons un suivi post-intervention pour votre satisfaction totale.' },
]

export default function Process() {
  return (
    <section id="processus" className={styles.section}>
      <div className="container">
        <div className="text-center">
          <div className="section-label">Notre méthode</div>
          <h2 className="section-title">Comment ça marche ?</h2>
          <p className="section-sub">Un processus simple et transparent, pensé pour vous faciliter la vie.</p>
        </div>
        <div className={styles.steps}>
          {steps.map((s, i) => (
            <div key={s.num} className={styles.step}>
              <div className={styles.num}>{s.num}</div>
              {i < steps.length - 1 && <div className={styles.connector}></div>}
              <h4>{s.title}</h4>
              <p>{s.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
