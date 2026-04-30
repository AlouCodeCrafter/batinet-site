import styles from './Footer.module.css'

export default function Footer() {
  return (
    <>
      <div className={styles.divider}></div>
      <footer className={styles.footer}>
        <p>
          &copy; 2025 <strong>BATINET</strong> — Prestations de Services en Tous Genres &nbsp;|&nbsp;
          Dakar, Sénégal &nbsp;|&nbsp;
          <a href="mailto:batinet.sn@gmail.com">batinet.sn@gmail.com</a>
        </p>
      </footer>
    </>
  )
}
