import { ClipTile, HookTime } from "@/components/ClipTile";
import { heroClips } from "@/lib/hooks";

const pills = ["All", "Cooking", "Talking head", "Craft", "Beauty"];

export default function Hero() {
  return (
    <section className="hero hero--collage ground-inverse" data-enter aria-labelledby="hero-h">
      <div className="wrap">
        <div className="hero-text grid hero__grid">
          <div className="hero__text span-5">
            <h1 id="hero-h">Video hooks for short-form creators</h1>
            <p className="hero__lead">
              A library of opening seconds that stop the scroll. Every hook says when to use it, why it holds a viewer,
              and how to film and edit it.
            </p>
            <div className="btn-row">
              <a className="btn btn--primary" href="/hooks">Browse hooks</a>
              <a className="btn btn--secondary" href="#moment">See the timing</a>
            </div>
            <p className="hero__proof">
              <span data-assumed>48 hooks</span>, each timed to a tenth of a second. For TikTok, Reels and Shorts. Then keep
              them watching with <a className="link" href="/transitions">transitions</a>.
            </p>
          </div>
          <div
            className="hero__art span-6 start-7"
            role="img"
            aria-label="The Hooked library: six vertical clips with their names, categories and the second each hook lands, and the filming notes for Hands close-up"
          >
            <div className="ly-piece ly-piece--main hk-win" aria-hidden="true">
              <div className="hk-win__bar"><b>Library</b><span>All hooks</span></div>
              <div className="hk-pills">
                {pills.map((p, i) => (
                  <span key={p} className={i === 0 ? "hk-pill is-on" : "hk-pill"}>{p}</span>
                ))}
              </div>
              <div className="hk-grid">
                {heroClips.map((c, i) => (
                  <div key={c.name}>
                    <ClipTile
                      photo={c.photo}
                      height={c.height}
                      objectPosition={c.objectPosition}
                      sizes="(max-width: 639px) 140px, 170px"
                      subject={`a ${c.category.toLowerCase()} clip`}
                      priority={i < 3}
                    />
                    <div className="hk-cap"><b>{c.name}</b><span>{c.category}</span></div>
                    <HookTime>{c.lands}</HookTime>
                  </div>
                ))}
              </div>
            </div>
            <div className="ly-piece ly-piece--note hk-note" aria-hidden="true">
              <div className="hk-note__head"><h5>Hands close-up</h5><HookTime>0:01.2</HookTime></div>
              <ol>
                <li>Open on the hands, not the face.</li>
                <li>Hold the shot for 1.2 seconds.</li>
                <li>Cut on the first turn of the wheel.</li>
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
