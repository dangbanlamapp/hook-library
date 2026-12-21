const pickPills = ["Cooking", "Craft", "Beauty", "Sport", "Tutorial"];

const shots = [
  { title: "Hands on the clay", note: "Phone flat, 20 cm away", hold: "2.0 s" },
  { title: "The first turn", note: "Same frame, no move", hold: "1.0 s" },
  { title: "The finished pot", note: "Step back, eye level", hold: "3.0 s" },
];

export default function Steps() {
  return (
    <section
      className="section ground-surface"
      id="steps"
      aria-labelledby="steps-h"
      data-moment="iris-opens"
      data-moment-opts='{"from": "base"}'
    >
      <div className="wrap">
        <div className="section-head"><h2 id="steps-h">Use a hook in 3 steps</h2></div>
        <div className="grid">
          <article className="card card--row card--open span-4 m-nolift">
            <span className="step-num">1</span>
            <h3>Pick the hook</h3>
            <p>Filter by what you film. Each hook says when it fits.</p>
            <div className="panel" role="img" aria-label="The category filter with Craft chosen">
              <div className="hk-step hk-step--pick" aria-hidden="true">
                <div className="hk-pills">
                  {pickPills.map((p) => (
                    <span key={p} className={p === "Craft" ? "hk-pill is-on" : "hk-pill"}>{p}</span>
                  ))}
                </div>
                <div>
                  <b>Hands close-up</b>
                  <p style={{ margin: "6px 0 0", color: "#6b6b6b" }}>For anything made by hand: clay, food, wood.</p>
                </div>
              </div>
            </div>
          </article>

          <article className="card card--row card--open span-4 m-nolift">
            <span className="step-num">2</span>
            <h3>Film the hook, shot by shot</h3>
            <p>Every shot is written out, with how long to hold it.</p>
            <div className="panel" role="img" aria-label="The shot list for Hands close-up">
              <ol className="hk-step hk-shots" aria-hidden="true">
                {shots.map((s) => (
                  <li key={s.title}>
                    <div><b>{s.title}</b><span>{s.note}</span></div>
                    <em>{s.hold}</em>
                  </li>
                ))}
              </ol>
            </div>
          </article>

          <article className="card card--row card--open span-4 m-nolift">
            <span className="step-num">3</span>
            <h3>Cut the video to the dot</h3>
            <p>Line the edit up with the red dot, then trim the rest.</p>
            <div className="panel" role="img" aria-label="An edit timeline with the cut at 1.2 seconds">
              <div className="hk-step" aria-hidden="true">
                <div className="hk-track">
                  <span /><span /><span /><span />
                  <div className="hk-track__head"><i /></div>
                </div>
                <div className="hk-track__ticks"><span>0:00</span><span>0:01</span><span>0:02</span><span>0:03</span></div>
                <div className="hk-track__note"><span>Cut lands</span><em>0:01.2</em></div>
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
