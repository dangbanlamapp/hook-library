import { faqs } from "@/lib/hooks";

const platforms = [
  { name: "TikTok", icon: "tiktok", w: 35, h: 40 },
  { name: "Instagram Reels", icon: "instagram", w: 40, h: 40 },
  { name: "YouTube Shorts", icon: "youtube", w: 40, h: 28, landscape: true },
];

export default function Faq() {
  return (
    <section className="section" id="faq" aria-labelledby="faq-h">
      <div className="wrap">
        <div className="grid">
          <div className="span-5 stack-4">
            <h2 id="faq-h">Questions about the library</h2>
            <p>Short answers before you film. Every hook is cut for these three:</p>
            <div className="ic-chip-row">
              {platforms.map((p) => (
                <span key={p.name} className="ic-chip">
                  <span className="ic-tile ic-tile--40">
                    <img
                      className={p.landscape ? "ic ic-land" : "ic"}
                      src={`/assets/icons/${p.icon}.svg`}
                      loading="lazy"
                      alt=""
                      width={p.w}
                      height={p.h}
                    />
                  </span>
                  {p.name}
                </span>
              ))}
            </div>
            <a className="link" href="#library">Open the hook list</a>
          </div>
          <div className="faq span-6 start-7">
            {faqs.map((f) => (
              <div key={f.q} className="faq__item">
                <h3>{f.q}</h3>
                <p data-assumed={f.assumed ? "" : undefined}>{f.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
