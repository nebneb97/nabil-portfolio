import { Face } from "../Faces";
import HeroDots from "../HeroDots";
import { Letters } from "../Text";

export default function Hero() {
  return (
    <section className="hero" id="top" data-bg="#060608" data-ink="#F4F4F5" data-name="Full Stack Developer">
      <HeroDots />
      <h1 aria-label="Nabil Adib"><b><Letters>nabil</Letters></b> <b><Letters>adib</Letters></b></h1>
      <div className="dock" data-front="me" data-rear="me" data-tilt="-14"><Face id="me" /></div>
      <p className="say">I build software end to end, from intuitive user experiences to the systems that power them.</p>
      <p className="cue">Scroll slowly to look around.<br />Scroll fast to make me dizzy.</p>
    </section>
  );
}
