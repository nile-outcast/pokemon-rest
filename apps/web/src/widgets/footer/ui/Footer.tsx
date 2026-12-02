import './Footer.css'

const REPO_URL = 'https://github.com/nile-outcast/pokemon-rest'

/** Подвал из ноды footerText: «Make with ❤️» и ссылка на GitHub */
export function Footer() {
  return (
    <footer className="footer">
      {/* в mobile-макете ссылка идёт первой строкой, подпись — второй */}
      <a
        className="footer__repo"
        href={REPO_URL}
        target="_blank"
        rel="noreferrer noopener"
      >
        github
      </a>

      <p className="footer__signature">Make with ❤️</p>
    </footer>
  )
}
