import './SiteFooter.css'

function SiteFooter() {
  return (
    <footer className="site-footer">
      <a className="footer-wordmark" href="#home">CLINTON</a>
      <span>FRONTEND DEVELOPMENT</span>
      <div className="footer-socials" aria-label="Social links">
        <a
          className="tiktok-link"
          href="https://www.tiktok.com/@clintonwebdev"
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Visit my TikTok profile"
          title="TikTok"
        >
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M19.6 7.2a6.7 6.7 0 0 1-4.1-1.4v8.1a5.8 5.8 0 1 1-5-5.7v3a2.8 2.8 0 1 0 2 2.7V2.5h3a3.9 3.9 0 0 0 4.1 3.7v3Z" />
          </svg>
        </a>
      </div>
    </footer>
  )
}

export default SiteFooter