import { projects } from "@/lib/content";
import { Face } from "../Faces";
import { Roll, Words } from "../Text";

// One section per project. Each .dock is a stop where the floating screen lands.
export default function Work({ onOpen }: { onOpen: (i: number) => void }) {
  return (
    <>
      {projects.map((p, i) => (
        <section key={p.id} id={i === 0 ? "work" : undefined} className={i % 2 ? "work flip" : "work"} data-bg={p.bg} data-ink={p.ink} data-name={p.name}>
          <div className="over">
            <h2 className="rise"><Words>{p.name}</Words></h2>
            <p>{p.line}</p>
            <button className="go" type="button" onClick={() => onOpen(i)}><Roll>See how it works</Roll></button>
          </div>
          <div className={`dock ${p.shape}`} data-front={p.id} data-rear={p.id} data-tilt={i % 2 ? 9 : -9} data-case={i}><Face id={p.id} /></div>
        </section>
      ))}
    </>
  );
}
