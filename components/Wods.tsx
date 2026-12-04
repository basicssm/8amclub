"use client";
import { WODS } from "@/lib/wods";
import { useLang } from "./LangProvider";

export default function Wods() {
  const { lang, t } = useLang();
  return (
    <section className="wods" id="wods">
      <div className="wods__head">
        <p className="label mono">{t.wods.label}</p>
        <h2>{t.wods.title[0]}<br />{t.wods.title[1]}</h2>
        <p className="mono wods__sub">{t.wods.sub}</p>
      </div>

      <div className="wods__grid">
        {WODS.map((w, i) => {
          const c = w[lang];
          return (
            <article key={w.id} className="wod">
              <div className="wod__top mono">
                <span>{String(i + 1).padStart(2, "0")}</span>
                <span className="wod__orig">{t.wods.original}</span>
              </div>
              <h3 className="wod__name">{w.name}</h3>
              <p className="wod__format mono">{c.format}{c.tag && <span className="wod__tag">{c.tag}</span>}</p>
              <ul className="wod__moves">
                {c.moves.map((m) => <li key={m}>{m}</li>)}
              </ul>
              <p className="wod__note">{c.note}</p>
            </article>
          );
        })}
      </div>
      <p className="wods__foot mono">{t.wods.note}</p>
    </section>
  );
}
