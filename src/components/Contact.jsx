import { useState, useRef } from 'react'
import emailjs from '@emailjs/browser'
import styles from './Contact.module.css'

// ============================================================
//  EMAILJS — Remplacez ces 3 valeurs par les vôtres
//  (voir guide de configuration ci-dessous dans le README)
// ============================================================
const EMAILJS_SERVICE_ID  = 'VOTRE_SERVICE_ID'   // ex: "service_abc123"
const EMAILJS_TEMPLATE_ID = 'VOTRE_TEMPLATE_ID'  // ex: "template_xyz789"
const EMAILJS_PUBLIC_KEY  = 'VOTRE_PUBLIC_KEY'   // ex: "aBcDeFgHiJkLmNoP"

const serviceOptions = [
  'BTP – Construction / Rénovation',
  'Carrelage & Pavage',
  'Peinture',
  'Électricité',
  'Plomberie',
  'Nettoyage professionnel',
  'Lavage de véhicule',
  'Transport routier',
  'Déménagement',
  'Sérigraphie',
  'Papeterie & Informatique',
  'Autre prestation',
]

export default function Contact() {
  const formRef = useRef(null)
  const [status, setStatus] = useState('idle') // idle | loading | success | error
  const [form, setForm] = useState({ nom: '', tel: '', email: '', service: '', message: '' })

  const handleChange = e => setForm(f => ({ ...f, [e.target.id]: e.target.value }))

  const handleSubmit = async e => {
    e.preventDefault()
    setStatus('loading')

    try {
      await emailjs.sendForm(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        formRef.current,
        { publicKey: EMAILJS_PUBLIC_KEY }
      )
      setStatus('success')
      setForm({ nom: '', tel: '', email: '', service: '', message: '' })
    } catch (err) {
      console.error('EmailJS error:', err)
      setStatus('error')
    }
  }

  return (
    <section id="contact" className={styles.section}>
      <div className="container">
        <div className={styles.grid}>

          <div>
            <div className={`section-label ${styles.label}`}>Nous contacter</div>
            <h2 className={`section-title ${styles.title}`}>Parlons de votre projet</h2>
            <p className={`section-sub ${styles.sub}`}>Devis gratuit sous 24h. Notre équipe est disponible pour répondre à toutes vos questions.</p>

            <div className={styles.infos}>
              <div className={styles.infoItem}>
                <span className={styles.infoIcon}>
                  <svg viewBox="0 0 24 24" fill="#C8102E" width="22" height="22">
                    <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/>
                  </svg>
                </span>
                <div>
                  <strong>Téléphone</strong>
                  <p><a href="tel:+221781967741">78 196 77 41</a> &nbsp;/&nbsp; <a href="tel:+221781967741">78 196 77 41</a></p>
                </div>
              </div>

              <div className={styles.infoItem}>
                <span className={styles.infoIcon}>
                  <svg viewBox="0 0 24 24" fill="#C8102E" width="22" height="22">
                    <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z"/>
                  </svg>
                </span>
                <div>
                  <strong>Email</strong>
                  <p><a href="mailto:batinet.sn@gmail.com">batinet.sn@gmail.com</a></p>
                </div>
              </div>

              <div className={styles.infoItem}>
                <span className={styles.infoIcon}>
                  <svg viewBox="0 0 24 24" fill="#C8102E" width="22" height="22">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z"/>
                  </svg>
                </span>
                <div>
                  <strong>Adresse</strong>
                  <p>Ouest Foire - Khandar, en face Salam School Dakar – 2er étage<br/>Dakar, Sénégal</p>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.formWrap}>
            <h3>Demande de devis gratuit</h3>

            {status === 'success' ? (
              <div className={styles.success}>
                <div className={styles.check}>✅</div>
                <h4>Message envoyé !</h4>
                <p>Merci, BATINET vous contactera dans les plus brefs délais (sous 24h).</p>
                <button className={styles.reset} onClick={() => setStatus('idle')}>
                  Envoyer une autre demande
                </button>
              </div>
            ) : (
              <form ref={formRef} onSubmit={handleSubmit}>
                <div className={styles.row}>
                  <div className={styles.group}>
                    <label htmlFor="nom">Nom complet *</label>
                    <input
                      id="nom" name="nom"
                      type="text" placeholder="Votre nom"
                      required value={form.nom} onChange={handleChange}
                    />
                  </div>
                  <div className={styles.group}>
                    <label htmlFor="tel">Téléphone *</label>
                    <input
                      id="tel" name="tel"
                      type="tel" placeholder="7X XXX XX XX"
                      required value={form.tel} onChange={handleChange}
                    />
                  </div>
                </div>

                <div className={styles.group}>
                  <label htmlFor="email">Email</label>
                  <input
                    id="email" name="email"
                    type="email" placeholder="votre@email.com"
                    value={form.email} onChange={handleChange}
                  />
                </div>

                <div className={styles.group}>
                  <label htmlFor="service">Service souhaité *</label>
                  <select
                    id="service" name="service"
                    required value={form.service} onChange={handleChange}
                  >
                    <option value="" disabled>Choisissez un service…</option>
                    {serviceOptions.map(s => <option key={s}>{s}</option>)}
                  </select>
                </div>

                <div className={styles.group}>
                  <label htmlFor="message">Description de votre projet</label>
                  <textarea
                    id="message" name="message"
                    placeholder="Décrivez brièvement votre besoin…"
                    value={form.message} onChange={handleChange}
                  />
                </div>

                {status === 'error' && (
                  <p className={styles.errorMsg}>
                    Une erreur s'est produite. Veuillez réessayer ou nous appeler directement.
                  </p>
                )}

                <button
                  type="submit"
                  className={styles.submit}
                  disabled={status === 'loading'}
                >
                  {status === 'loading' ? 'Envoi en cours…' : 'Envoyer ma demande'}
                </button>
              </form>
            )}
          </div>

        </div>
      </div>
    </section>
  )
}
