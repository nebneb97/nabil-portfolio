import { services } from "@/lib/content";
import { Face } from "../Faces";
import { Roll, Words } from "../Text";

type Props = { current: number; onPick: (i: number) => void; onAsk: (service: string) => void };

export default function Services({ current, onPick, onAsk }: Props) {
  return (
    <section className="serve" id="services" data-bg="#0B3D91" data-ink="#EAF6FF" data-name="Services">
      <div className="over">
        <h2 className="rise"><Words>What can I build you?</Words></h2>
        <ul>
          {services.map((s, i) => (
            <li key={s.name} className={i === current ? "open" : undefined}>
              <button type="button" aria-expanded={i === current} onClick={() => onPick(i)}>
                <small>{String(i + 1).padStart(2, "0")}</small>{s.name}
              </button>
              <div>
                <div className="body">
                  <p>{s.text}</p>
                  <p className="tags">{s.stack.map((t) => <span key={t}>{t}</span>)}</p>
                  <a className="ask" href="#contact" onClick={() => onAsk(s.name)}><Roll>Ask about this</Roll><i aria-hidden="true">→</i></a>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className="side"><div className="dock" data-front="what" data-rear="about" data-tilt="-10"><Face id="what" service={services[current].screen} /></div></div>
    </section>
  );
}
