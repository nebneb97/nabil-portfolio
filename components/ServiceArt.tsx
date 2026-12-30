import { services } from "@/lib/content";

// Small drawings for the services card, in the section's colours.
const INK = "#0B3D91", SKY = "#38BDF8", PALE = "#CFEAFB", WHITE = "#FFFFFF";

function Web() {
  return (
    <>
      <rect x="40" y="30" width="320" height="200" rx="18" fill={WHITE} stroke={INK} strokeWidth="6" />
      <path d="M40 72h320" stroke={INK} strokeWidth="6" />
      {[66, 88, 110].map((x) => <circle key={x} cx={x} cy="51" r="7" fill={x === 66 ? SKY : PALE} />)}
      <rect x="62" y="94" width="70" height="114" rx="8" fill={PALE} />
      <rect x="150" y="94" width="186" height="20" rx="6" fill={INK} />
      <rect x="150" y="126" width="140" height="12" rx="6" fill={PALE} />
      <rect x="150" y="148" width="160" height="12" rx="6" fill={PALE} />
      <rect x="150" y="178" width="84" height="30" rx="15" fill={SKY} />
    </>
  );
}

function Backend() {
  const disk = (y: number, fill: string) => (
    <g key={y}>
      <path d={`M60 ${y}v34c0 12 40 22 90 22s90-10 90-22V${y}`} fill={fill} stroke={INK} strokeWidth="6" />
      <ellipse cx="150" cy={y} rx="90" ry="22" fill={fill} stroke={INK} strokeWidth="6" />
    </g>
  );
  return (
    <>
      {disk(170, PALE)}{disk(118, WHITE)}{disk(66, SKY)}
      <path d="M240 120h50M240 172h50" stroke={INK} strokeWidth="6" strokeDasharray="10 9" />
      <rect x="290" y="96" width="72" height="100" rx="14" fill={WHITE} stroke={INK} strokeWidth="6" />
      <text x="326" y="158" textAnchor="middle" fontSize="38" fontWeight="700" fill={INK}>{"{ }"}</text>
    </>
  );
}

function Mobile() {
  return (
    <>
      <rect x="138" y="14" width="124" height="232" rx="24" fill={WHITE} stroke={INK} strokeWidth="6" />
      <rect x="178" y="26" width="44" height="10" rx="5" fill={INK} />
      <rect x="154" y="50" width="92" height="54" rx="10" fill={SKY} />
      <rect x="154" y="114" width="92" height="16" rx="6" fill={PALE} />
      <rect x="154" y="138" width="64" height="16" rx="6" fill={PALE} />
      <rect x="154" y="166" width="92" height="40" rx="10" fill={PALE} />
      {[170, 200, 230].map((x) => <circle key={x} cx={x} cy="226" r="6" fill={x === 170 ? SKY : PALE} />)}
      <path d="M96 90c-20 18-20 62 0 80M304 90c20 18 20 62 0 80" fill="none" stroke={SKY} strokeWidth="6" strokeLinecap="round" />
    </>
  );
}

function Cloud() {
  return (
    <>
      <path d="M118 150a44 44 0 0 1 8-87 62 62 0 0 1 118-6 46 46 0 0 1 38 93z" fill={WHITE} stroke={INK} strokeWidth="6" strokeLinejoin="round" />
      <path d="M200 132V82m-22 22 22-22 22 22" fill="none" stroke={SKY} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      {[86, 166, 246].map((x) => (
        <g key={x}>
          <path d={`M${x + 34} 150v26`} stroke={INK} strokeWidth="6" />
          <rect x={x} y="176" width="68" height="46" rx="10" fill={PALE} stroke={INK} strokeWidth="6" />
          <circle cx={x + 20} cy="199" r="6" fill={SKY} />
          <rect x={x + 32} y="194" width="22" height="10" rx="5" fill={INK} />
        </g>
      ))}
    </>
  );
}

const ART = { web: Web, backend: Backend, mobile: Mobile, cloud: Cloud };

// The services card: a drawing, the name, and the tools used for it. Every service is drawn once and
// stacked; picking another crossfades to it, so the card changes smoothly instead of swapping at once.
export default function ServiceArt({ screen }: { screen: string }) {
  return (
    <>
      {services.map((s) => {
        const Art = ART[s.art];
        return (
          <div key={s.screen} className={s.screen === screen ? "pane on" : "pane"}>
            <svg className="art" viewBox="0 0 400 260" aria-hidden="true"><Art /></svg>
            <b>{s.screen}</b>
            <small>{s.stack.join(" · ")}</small>
          </div>
        );
      })}
    </>
  );
}
