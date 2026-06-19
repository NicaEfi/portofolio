const GITHUB_URL   = 'https://github.com/NicaEfi'
const LINKEDIN_URL = 'https://www.linkedin.com/in/ioana-efi-nica-131b322ba/'

export default function Footer() {
  return (
    <footer className="py-8 border-t border-neutral-800/60">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4 text-sm text-neutral-700">
        <p>
          © {new Date().getFullYear()}{' '}
          <span className="text-neutral-500">Ioana-Efi Nica</span>
          . All rights reserved.
        </p>

        <nav aria-label="Footer social links" className="flex gap-6">
          <a
            href={GITHUB_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-neutral-400 transition-colors"
          >
            GitHub
          </a>
          <a
            href={LINKEDIN_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-neutral-400 transition-colors"
          >
            LinkedIn
          </a>
        </nav>
      </div>
    </footer>
  )
}
