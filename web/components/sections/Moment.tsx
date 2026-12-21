import { ClipTile, HookTime } from "@/components/ClipTile";

export default function Moment() {
  return (
    <section className="section" id="moment" aria-labelledby="moment-h">
      <div className="wrap">
        <div className="grid">
          <div className="span-5 stack-6">
            <h2 id="moment-h">A red dot marks the second each hook lands</h2>
            <p className="t-lead">
              Each clip shows the moment its hook takes hold, timed to a tenth of a second. Cut your own video so that
              moment lands at the same time.
            </p>
            <ul className="stack-2">
              <li>Times read minutes, seconds and tenths: 0:01.6.</li>
              <li>One dot per clip, top right, never on the words.</li>
            </ul>
            <a className="link" href="#library">Open the hook list</a>
          </div>
          <div
            className="frame frame--split span-6 start-7"
            role="img"
            aria-label="The Top shot pour clip with its scrub line: the hook lands at 1.6 seconds of a 3-second opening"
          >
            <div className="stage" aria-hidden="true">
              <div className="hk-player">
                <ClipTile photo="f179456555" height={889} sizes="(max-width: 1279px) 140px, 200px" subject="a food clip" />
                <div className="hk-cap"><b>Top shot pour</b><span>Food</span></div>
                <HookTime>0:01.6</HookTime>
              </div>
              <div className="hk-scrub">
                <b>Opening, first 3 seconds</b>
                <div className="hk-scrub__line"><i /></div>
                <div className="hk-scrub__ticks"><span>0:00.0</span><span>0:01.6</span><span>0:03.0</span></div>
                <dl>
                  <dt>Lands</dt><dd>0:01.6</dd>
                  <dt>Shot</dt><dd>Top down</dd>
                  <dt>Cut</dt><dd>On the pour</dd>
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
