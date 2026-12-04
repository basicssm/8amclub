"use client";
import { useEffect, useState } from "react";
import { WODS } from "@/lib/wods";
import { useLang } from "./LangProvider";

/** Below this width the cards become an accordion (keep in sync with globals.css). */
const MOBILE = "(max-width: 700px)";

export default function Wods() {
  const { lang, t } = useLang();
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia(MOBILE);
    const sync = () => setMobile(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  return (
    <section className="wods" id="wods">
      <div className="wods__head">
        <p className="label mono">{t.wods.label}</p>
        <h2>{t.wods.title[0]}<br />{t.wods.title[1]}</h2>
        <p className="mono wods__sub"><span className="wods__orig">{t.wods.original}</span>{t.wods.sub}</p>
      </div>

      <div className="wods__grid">
        {WODS.map((w, i) => {
          const c = w[lang];
          const isOpen = open === w.id;
          // On desktop every card is always expanded; the toggle only matters on mobile
          const expanded = !mobile || isOpen;
          return (
            <article key={w.id} className={`wod${isOpen ? " is-open" : ""}`}>
              <h3 className="wod__h">
                <button
                  type="button"
                  className="wod__head"
                  aria-expanded={expanded}
                  aria-controls={`wod-${w.id}`}
                  tabIndex={mobile ? 0 : -1}
                  onClick={() => setOpen(isOpen ? null : w.id)}
                >
                  <span className="wod__num mono">{String(i + 1).padStart(2, "0")}</span>
                  <span className="wod__name">{w.name}</span>
                  <span className="wod__format mono">
                    {c.format}
                    {c.tag && <span className="wod__tag">{c.tag}</span>}
                  </span>
                  <span className="wod__chev" aria-hidden>+</span>
                </button>
              </h3>
              <div className="wod__body" id={`wod-${w.id}`}>
                <ul className="wod__moves">
                  {c.moves.map((m) => <li key={m}>{m}</li>)}
                </ul>
                <p className="wod__note">{c.note}</p>
              </div>
            </article>
          );
        })}
      </div>
      <p className="wods__foot mono">{t.wods.note}</p>
    </section>
  );
}
