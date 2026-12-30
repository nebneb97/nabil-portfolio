import { email, faqs, github, linkedin } from "@/lib/content";
import ContactForm from "../ContactForm";
import { Face } from "../Faces";
import { Roll, Words } from "../Text";

// The form and questions, then the big email address at the very end.
type Props = { mailNote: string; onCopy: () => void; asked: string; visitors: number | null };

export default function Contact({ mailNote, onCopy, asked, visitors }: Props) {
  return (
    <>
      <section className="talk over" id="contact" data-bg="#38BDF8" data-ink="#060608" data-name="Say hello">
        <h2 className="rise"><Words>Tell me what you&apos;re building.</Words></h2>
        <div className="cols">
          <ContactForm asked={asked} />
          <div className="faq">
            <h3>Common questions</h3>
            {faqs.map((f) => (
              <details key={f.q}><summary>{f.q}</summary><p>{f.a}</p></details>
            ))}
          </div>
        </div>
      </section>

      <section className="end" data-bg="#38BDF8" data-ink="#060608" data-name="Say hello">
        <div className="dock" data-front="next" data-rear="next" data-tilt="6"><Face id="next" /></div>
        <div className="over">
          <p>Or skip the form. I&apos;ll tell you honestly whether I can help. Open to freelance work and select full-time roles.</p>
          <button id="mail" type="button" aria-label={`Copy ${email}`} onClick={onCopy}>{[...email].map((c, i) => <i key={i}>{c}</i>)}</button>
          <footer>
            <span role="status">{mailNote}</span>
            {visitors && <span className="visits">{visitors.toLocaleString("en")} people have stopped by. Thanks for being one.</span>}
            <div>
              <a href={`mailto:${email}`}><Roll>Email</Roll></a>
              <a href={github} target="_blank" rel="noopener"><Roll>GitHub</Roll></a>
              <a href={linkedin} target="_blank" rel="noopener"><Roll>LinkedIn</Roll></a>
            </div>
          </footer>
        </div>
      </section>
    </>
  );
}
