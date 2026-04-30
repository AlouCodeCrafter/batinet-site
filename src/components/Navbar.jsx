import { useState } from 'react'
import styles from './Navbar.module.css'
import logo from '../assets/logo.png'

export default function Navbar() {
  const [open, setOpen] = useState(false)

  const links = [
    { label: 'Nos Services', href: '#services' },
    { label: 'Galerie', href: '#galerie' },
    { label: 'Pourquoi Nous', href: '#pourquoi' },
    { label: 'Avis Clients', href: '#temoignages' },
  ]

  return (
    <nav className={styles.nav}>
      <div className={styles.inner}>
        <a href="#accueil" className={styles.logoWrap}>
          <img src={logo} alt="Logo BATINET" className={styles.logoIcon} />
          <div className={styles.logoText}>
            <strong>BATINET</strong>
            <small>Prestations de Services</small>
          </div>
        </a>

        <ul className={`${styles.links} ${open ? styles.open : ''}`}>
          {links.map(l => (
            <li key={l.href}>
              <a href={l.href} onClick={() => setOpen(false)}>{l.label}</a>
            </li>
          ))}
          <li>
            <a href="#contact" className={styles.btnNav} onClick={() => setOpen(false)}>
              Demander un devis
            </a>
          </li>
        </ul>

        <button className={styles.hamburger} onClick={() => setOpen(o => !o)} aria-label="Menu">
          <span className={open ? styles.bar1Open : ''}></span>
          <span className={open ? styles.bar2Open : ''}></span>
          <span className={open ? styles.bar3Open : ''}></span>
        </button>
      </div>
    </nav>
  )
}
