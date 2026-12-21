const columns = [
  { title: "Library", links: [["Hooks", "/hooks"], ["Transitions", "/transitions"]] },
  { title: "Timing", links: [["The red dot", "#moment"], ["Reading times", "#moment"]] },
  { title: "Filming", links: [["Three steps", "#steps"], ["Shot lists", "#steps"]] },
  { title: "Questions", links: [["Answers", "#faq"], ["Contact", "#contact"]] },
];

// Links to the legal pages are plain <a>: a full load re-runs the design system's page scripts.
export default function SiteFooter() {
  return (
    <footer className="footer closing" id="contact" aria-labelledby="close-h">
      <div className="wrap">
        <div className="closing__cta close--word">
          <div className="section-head--split">
            <div>
              <h2 id="close-h">Find the hook for your next video</h2>
              <p className="t-lead">Filed by what you film, timed to a tenth of a second.</p>
            </div>
            <a className="btn btn--primary" href="/hooks">
              Browse hooks
              <svg className="m-arrow" viewBox="0 0 12 12" aria-hidden="true">
                <path className="m-arrow__stem" d="M1 6h8" />
                <path className="m-arrow__head" d="M4.5 2.5 8 6l-3.5 3.5" />
              </svg>
            </a>
          </div>
          <p className="close__word" aria-hidden="true">Hooked<span className="rec-dot" /></p>
        </div>
        <div className="closing__links">
          <div className="grid">
            <div className="span-4 stack-4">
              <p className="footer__lede">Opening seconds, with the notes to film them.</p>
            </div>
            {columns.map((col) => (
              <div key={col.title} className="span-2 footer__col">
                <h3>{col.title}</h3>
                <ul>
                  {col.links.map(([label, href]) => (
                    <li key={label}><a href={href}>{label}</a></li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="footer__legal">
            <span>&copy; 2026 Hooked. Product names and logos are trademarks of their owners.</span>
            <span><a href="/privacy">Privacy</a> &nbsp; <a href="/terms">Terms</a></span>
            <a className="credits" href="/credits">Photographs via Wikimedia Commons</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
