import { photoSrc, photoSrcSet } from "@/lib/hooks";

export default function SiteHeader() {
  return (
    <header className="nav nav--tone">
      <div className="wrap nav__bar">
        <a className="skip-link" href="#top">Skip to content</a>
        <a className="nav__logo" href="#top">
          Hooked<span className="rec-dot" aria-hidden="true" />
        </a>
        <nav className="nav__links" aria-label="Main">
          <div className="nav__item">
            <a className="nav__link" href="#library">
              Hooks{" "}
              <svg className="chev" viewBox="0 0 12 12" aria-hidden="true">
                <path d="M3 4.5l3 3 3-3" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </a>
            <div className="nav__menu">
              <div className="wrap grid">
                <div className="menu-col span-3">
                  <p className="t-label">By opening</p>
                  <a href="#library">Result first<span>Show the finished thing</span></a>
                  <a href="#library">Mid-action start<span>Open inside the movement</span></a>
                  <a href="#library">Question to camera<span>Ask what they wonder</span></a>
                </div>
                <div className="menu-col span-3">
                  <p className="t-label">The notes</p>
                  <a href="#moment">Timing<span>Where the hook lands</span></a>
                  <a href="#steps">Filming and editing<span>Three steps per hook</span></a>
                  <a href="#faq">Questions<span>Short answers</span></a>
                </div>
                <a className="menu-card span-3 start-10" href="#library">
                  <div className="panel">
                    <img
                      className="frame__img"
                      src={photoSrc("f195693277")}
                      srcSet={photoSrcSet("f195693277")}
                      sizes="260px"
                      loading="lazy"
                      alt="Chopped carrots and red onion on a board"
                      width={500}
                      height={667}
                      data-source="stand-in"
                      data-subject="a cooking clip"
                    />
                  </div>
                  <span className="t-card">Start with Result first</span>
                  <span className="t-small muted">The hook most cooks use</span>
                </a>
              </div>
            </div>
          </div>
          <div className="nav__item"><a className="nav__link" href="/transitions">Transitions</a></div>
          <div className="nav__item"><a className="nav__link" href="#moment">Timing</a></div>
          <div className="nav__item"><a className="nav__link" href="#steps">Filming</a></div>
          <div className="nav__item"><a className="nav__link" href="#faq">Questions</a></div>
        </nav>
        <div className="nav__actions">
          <a className="btn btn--primary" href="/hooks">Browse hooks</a>
        </div>
        <button className="nav__toggle" type="button" aria-expanded="false" aria-label="Menu">
          <svg width="18" height="18" viewBox="0 0 18 18" aria-hidden="true">
            <path d="M2 5h14M2 13h14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
        </button>
      </div>
    </header>
  );
}
