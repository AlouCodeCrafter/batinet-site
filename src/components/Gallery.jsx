import { useState } from 'react'
import styles from './Gallery.module.css'
import btpImg from '../assets/btp.png'
import nettoyageImg from '../assets/nettoyage.png'
import peintureImg from '../assets/peinture.png'
import demenagementImg from '../assets/demenagement.png'
import electriciteImg from '../assets/electricite.png'
import btpImg2 from '../assets/btp2.png'
import carrelageImg from '../assets/carrelage.png'

// Nouvelles images BTP
import img1 from '../assets/img1.jpeg'
import img2 from '../assets/img2.jpeg'
import img3 from '../assets/img3.jpeg'
import img4 from '../assets/img4.jpeg'
import img5 from '../assets/img5.jpeg'
import img6 from '../assets/img6.jpeg'
import img7 from '../assets/img7.jpeg'
import img8 from '../assets/img8.jpeg'
import img9 from '../assets/img9.jpeg'
import img10 from '../assets/img10.jpeg'
import img11 from '../assets/img11.jpeg'
import img12 from '../assets/img12.jpeg'
import img13 from '../assets/img13.jpeg'
import whatsappImg from '../assets/WhatsApp Image 2026-04-24 at 15.44.18 (15).jpeg'

const images = [
  {
    src: btpImg2,
    alt: 'Chantier de construction',
    categorie: 'BTP',
  },
  {
    src: nettoyageImg,
    alt: 'Nettoyage professionnel de bureaux',
    categorie: 'Nettoyage',
  },
  {
    src: peintureImg,
    alt: 'Travaux de peinture intérieure',
    categorie: 'Peinture',
  },
  {
    src: carrelageImg,
    alt: 'Pose de carrelage',
    categorie: 'Carrelage',
  },
  {
    src: electriciteImg,
    alt: 'Installation électrique',
    categorie: 'Électricité',
  },
  {
    src: demenagementImg,
    alt: 'Déménagement professionnel',
    categorie: 'Déménagement',
  },
  {
    src: whatsappImg ,
    alt: 'Maçonnerie et gros œuvre',
    categorie: 'BTP',
  },

  // ── Nouvelles images BTP ──────────────────────────────────
  { src: img1,        alt: 'Réalisation BTP 1',  categorie: 'BTP' },
  { src: img2,        alt: 'Réalisation BTP 2',  categorie: 'BTP' },
  { src: img3,        alt: 'Réalisation BTP 3',  categorie: 'BTP' },
  { src: img4,        alt: 'Réalisation BTP 4',  categorie: 'BTP' },
  { src: img5,        alt: 'Réalisation BTP 5',  categorie: 'BTP' },
  { src: img6,        alt: 'Réalisation BTP 6',  categorie: 'BTP' },
  { src: img7,        alt: 'Réalisation BTP 7',  categorie: 'BTP' },
  { src: img8,        alt: 'Réalisation BTP 8',  categorie: 'BTP' },
  { src: img9,        alt: 'Réalisation BTP 9',  categorie: 'BTP' },
  { src: img10,       alt: 'Réalisation BTP 10', categorie: 'BTP' },
  { src: img11,       alt: 'Réalisation BTP 11', categorie: 'BTP' },
  { src: img12,       alt: 'Réalisation BTP 12', categorie: 'BTP' },
  { src: img13,       alt: 'Réalisation BTP 13', categorie: 'BTP' },
  { src: whatsappImg, alt: 'Réalisation BTP 14', categorie: 'BTP' },
]

// ... reste du composant inchangé

const categories = ['Tous', ...new Set(images.map(i => i.categorie))]

export default function Gallery() {
  const [active, setActive] = useState('Tous')
  const [lightbox, setLightbox] = useState(null) // index de l'image ouverte

 const filtered = active === 'Tous'
  ? categories
      .filter(cat => cat !== 'Tous')
      .flatMap(cat => images.filter(i => i.categorie === cat).slice(0, 2))
  : images.filter(i => i.categorie === active)

  const openLightbox = idx => setLightbox(idx)
  const closeLightbox = () => setLightbox(null)
  const prev = () => setLightbox(i => (i - 1 + filtered.length) % filtered.length)
  const next = () => setLightbox(i => (i + 1) % filtered.length)

  const handleKey = e => {
    if (e.key === 'Escape') closeLightbox()
    if (e.key === 'ArrowLeft') prev()
    if (e.key === 'ArrowRight') next()
  }

  return (
    <section id="galerie" className={styles.section} onKeyDown={handleKey} tabIndex="-1">
      <div className="container">
        <div className="text-center">
          <div className="section-label">Notre travail</div>
          <h2 className="section-title">Galerie de réalisations</h2>
          <p className="section-sub">Un aperçu de nos chantiers et interventions à Dakar et ses environs.</p>
        </div>

        {/* Filtres */}
        <div className={styles.filters}>
          {categories.map(cat => (
            <button
              key={cat}
              className={`${styles.filter} ${active === cat ? styles.filterActive : ''}`}
              onClick={() => setActive(cat)}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grille */}
        <div className={styles.grid}>
          {filtered.map((img, idx) => (
            <div
              key={img.src + idx}
              className={styles.item}
              onClick={() => openLightbox(idx)}
            >
              <img src={img.src} alt={img.alt} loading="lazy" />
              <div className={styles.overlay}>
                <span className={styles.overlayIcon}>🔍</span>
                <span className={styles.overlayCategorie}>{img.categorie}</span>
                <p className={styles.overlayAlt}>{img.alt}</p>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className={styles.cta}>
          <a href="#contact" className="btn-primary">
            Demandez votre devis gratuit
          </a>
        </div>
      </div>

      {/* Lightbox */}
      {lightbox !== null && (
        <div className={styles.lightbox} onClick={closeLightbox}>
          <button className={styles.lbClose} onClick={closeLightbox} aria-label="Fermer">✕</button>
          <button className={`${styles.lbArrow} ${styles.lbPrev}`} onClick={e => { e.stopPropagation(); prev() }} aria-label="Précédent">‹</button>
          <div className={styles.lbContent} onClick={e => e.stopPropagation()}>
            <img src={filtered[lightbox].src} alt={filtered[lightbox].alt} />
            <div className={styles.lbCaption}>
              <span className={styles.lbCategorie}>{filtered[lightbox].categorie}</span>
              <p>{filtered[lightbox].alt}</p>
            </div>
          </div>
          <button className={`${styles.lbArrow} ${styles.lbNext}`} onClick={e => { e.stopPropagation(); next() }} aria-label="Suivant">›</button>
        </div>
      )}
    </section>
  )
}
