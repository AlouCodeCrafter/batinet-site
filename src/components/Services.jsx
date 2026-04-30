import { useEffect, useRef } from 'react'
import styles from './Services.module.css'

const services = [
  { icon: '🏗️', title: 'BTP', desc: 'Construction, rénovation, extension, démolition, maçonnerie, charpente, couverture, menuiserie, plâtrerie, revêtements de sols.' },
  { icon: '🪟', title: 'Carrelage & Pavage', desc: 'Pose de carrelage mural et de sol, mosaïque, faïence, grès cérame, pavage extérieur.' },
  { icon: '🎨', title: 'Peinture', desc: 'Peinture intérieure et extérieure, revêtements muraux, enduits décoratifs.' },
  { icon: '⚡', title: 'Électricité', desc: 'Installation électrique, dépannage, mise en conformité, domotique.' },
  { icon: '🔧', title: 'Plomberie', desc: 'Installation sanitaire, dépannage, entretien des réseaux d\'eau.' },
  { icon: '🌿', title: 'Espaces Verts', desc: 'Entretien d\'espaces verts, jardinage, aménagement extérieur.' },
]

function ServiceCard({ service }) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) { el.classList.add(styles.visible); observer.unobserve(el) } },
      { threshold: 0.1 }
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className={styles.card}>
      <div className={styles.icon}>{service.icon}</div>
      <h3>{service.title}</h3>
      <p>{service.desc}</p>
    </div>
  )
}

export default function Services() {
  return (
    <section id="services" className={styles.section}>
      <div className="container">
        <div className="text-center">
          <div className="section-label">Ce que nous faisons</div>
          <h2 className="section-title">Nos Prestations de Services</h2>
          <p className="section-sub">Une gamme complète de services pour tous vos besoins de construction et d'aménagement à Dakar et ses environs.</p>
        </div>
        <div className={styles.grid}>
          {services.map(s => <ServiceCard key={s.title} service={s} />)}
        </div>
      </div>
    </section>
  )
}