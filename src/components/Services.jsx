import { useEffect, useRef } from 'react'
import styles from './Services.module.css'

const services = [
  { icon: '🏗️', title: 'BTP', desc: 'Construction, rénovation, extension, démolition, maçonnerie, charpente, couverture, menuiserie, plâtrerie, revêtements de sols.' },
  { icon: '🪟', title: 'Carrelage & Pavage', desc: 'Pose de carrelage mural et de sol, mosaïque, faïence, grès cérame, pavage extérieur.' },
  { icon: '🎨', title: 'Peinture', desc: 'Peinture intérieure et extérieure, revêtements muraux, enduits décoratifs.' },
  { icon: '⚡', title: 'Électricité', desc: 'Installation électrique, dépannage, mise en conformité, domotique.' },
  { icon: '🔧', title: 'Plomberie', desc: 'Installation sanitaire, dépannage, entretien des réseaux d\'eau.' },
  { icon: '🧹', title: 'Nettoyage Professionnel', desc: 'Nettoyage de bureaux, d\'immeubles, de maisons, de chantiers et de vitres.' },
  { icon: '🚗', title: 'Lavage de Véhicule', desc: 'Lavage intérieur et extérieur de voitures, motos, camions et véhicules utilitaires.' },
  { icon: '🚚', title: 'Transport Routier', desc: 'Transport de marchandises, location de véhicules avec chauffeur.' },
  { icon: '📦', title: 'Déménagement', desc: 'Déménagement de particuliers et professionnels : emballage, déballage, transport et installation.' },
  { icon: '🖨️', title: 'Sérigraphie', desc: 'Impression sur textiles, objets publicitaires et supports de communication.' },
  { icon: '📎', title: 'Papeterie', desc: 'Fournitures de bureau, papeterie scolaire et consommables informatiques.' },
  { icon: '💻', title: 'Matériel Informatique', desc: 'Vente d\'ordinateurs, tablettes, smartphones, imprimantes et logiciels.' },
  { icon: '🌿', title: 'Espaces Verts', desc: 'Entretien d\'espaces verts, jardinage, aménagement extérieur.' },
  { icon: '🛎️', title: 'Conciergerie', desc: 'Services sur mesure : conciergerie, maintenance informatique, assistance quotidienne.' },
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
          <p className="section-sub">Une gamme complète de services pour répondre à tous vos besoins, du chantier à la maison, du bureau à la route.</p>
        </div>
        <div className={styles.grid}>
          {services.map(s => <ServiceCard key={s.title} service={s} />)}
        </div>
      </div>
    </section>
  )
}
