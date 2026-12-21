import { ClipTile, HookTime } from "@/components/ClipTile";
import { libraryRows, openHook } from "@/lib/hooks";

const categories = ["Cooking", "Talking head", "Lifestyle", "Craft", "Beauty"];

export default function Library() {
  return (
    <section className="section" id="library" aria-labelledby="library-h">
      <div className="wrap">
        <div className="grid">
          <h2 className="span-5" id="library-h">Every hook, with its notes open beside it</h2>
          <div className="span-6 start-7 stack-4">
            <p>
              Pick a hook from the list and read it like a director&apos;s note: when to use it, why it holds, the shots
              to film and where to cut.
            </p>
            <a className="link" href="#steps">See the three steps</a>
          </div>
        </div>
        <div
          className="ui app fill"
          role="img"
          aria-label="The hook list beside the open hook Over the shoulder, with when to use it, why it works, how to film it and how to edit it"
        >
          <div className="app__pane app__pane--list">
            <div className="ui ui-panel ui-win" data-ui="window" data-ui-still="">
              <div className="ui-win__bar">
                <span className="ui-dots" aria-hidden="true"><i /><i /><i /></span>
                <span className="ui-win__crumb">Hooked <i>/</i> <b>Library</b></span>
                <span className="ui-spacer" />
                <span className="ui-win__search" aria-hidden="true">
                  <svg className="ui-icon" viewBox="0 0 16 16"><circle cx="7" cy="7" r="4.5" /><path d="m10.5 10.5 3 3" /></svg>
                  <span className="ui-win__ph">Search</span>
                  <span className="ui-kbd">/</span>
                </span>
              </div>
              <div className="ui-win__body">
                <nav className="ui-win__side" aria-hidden="true">
                  <span className="ui-win__nav is-on">All hooks<em>48</em></span>
                  <span className="ui-win__nav">Saved<em>6</em></span>
                  <span className="ui-win__label">Categories</span>
                  {categories.map((c) => (
                    <span key={c} className="ui-win__nav">{c}</span>
                  ))}
                </nav>
                <div className="ui-win__main">
                  <div className="ui-win__cols" aria-hidden="true"><span>Hook</span><span>Lands</span></div>
                  <ul className="ui-win__rows">
                    {libraryRows.map((r) => (
                      <li key={r.name} className={r.selected ? "ui-win__row is-sel" : "ui-win__row"} data-row="">
                        <span className="ui-win__who">{r.name}</span>
                        <span className="ui-win__sub">{r.category}</span>
                        <span className="hk-t">{r.lands}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
          <div className="app__pane app__pane--open">
            <div className="hk-open">
              <div className="hk-open__clip">
                <ClipTile photo={openHook.photo} height={openHook.height} sizes="(max-width: 639px) 96px, 200px" subject="a lifestyle clip" />
                <HookTime>{openHook.lands}</HookTime>
              </div>
              <div>
                <div className="hk-open__head">
                  <div><h4>{openHook.name}</h4><span className="hk-open__meta">{openHook.category}</span></div>
                  <span className="hk-save"><i />Save hook</span>
                </div>
                <h5>When to use it</h5>
                <p>{openHook.when}</p>
                <h5>Why it works</h5>
                <p>{openHook.why}</p>
                <h5>How to film it</h5>
                <ol>{openHook.film.map((s) => <li key={s}>{s}</li>)}</ol>
                <h5>How to edit it</h5>
                <ol>{openHook.edit.map((s) => <li key={s}>{s}</li>)}</ol>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
