// Equip&Go on the phone: five app screens that slide by themselves, from finding a store to
// picking up the gear. The first screen is repeated at the end so the loop restarts without a jump.
// Timing lives in app/globals.css (@keyframes equip). Prices and dates are only for show.

const C = { mint: "#DDEFE4", park: "#BFE3D3", water: "#7CC4DE", green: "#17795A", dark: "#14261F", soft: "#4E6B5D", cream: "#FFF8E6", sand: "#E9E2CC", amber: "#FFB627", red: "#E5402A", blue: "#2F80ED", white: "#FFFFFF" };
const STEPS = 5;

// Thin bars across the top: how far through the rental you are.
function Progress({ step }: { step: number }) {
  const w = (234 - (STEPS - 1) * 6) / STEPS;
  return (
    <>
      {Array.from({ length: STEPS }, (_, i) => (
        <rect key={i} x={18 + i * (w + 6)} y="8" width={w} height="4" rx="2" fill={C.dark} opacity={i <= step ? 0.9 : 0.15} />
      ))}
    </>
  );
}

function Header({ title }: { title: string }) {
  return <text x="22" y="46" fontSize="16" fontWeight="700" fill={C.dark}>‹  {title}</text>;
}

function Button({ label }: { label: string }) {
  return (
    <>
      <rect x="24" y="478" width="222" height="46" rx="23" fill={C.amber} />
      <text x="135" y="507" textAnchor="middle" fontSize="17" fontWeight="700" fill={C.dark}>{label}</text>
    </>
  );
}

function Screen({ children, bg = C.cream }: { children: React.ReactNode; bg?: string }) {
  return (
    <svg viewBox="0 0 270 555" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <rect width="270" height="555" fill={bg} />
      {children}
    </svg>
  );
}

// 1. Find the nearest store: you (blue dot), stores (green pins), the nearest one (red).
function Find() {
  return (
    <Screen bg={C.mint}>
      <path fill={C.park} d="M-10 40q60-20 90 30t-20 90q-50 20-70-10zM190 250q50-10 90 20v90H170q-10-70 20-110z" />
      <path fill={C.water} d="M200-10q-30 70 10 120t-10 140l20 0q40-80 0-140t10-120z" />
      <path d="M-10 230 100 190l60 30 120-60M70-10l30 200 10 180" fill="none" stroke={C.white} strokeWidth="14" strokeLinecap="round" />
      <path d="M100 190 40 360M160 220l20 140" fill="none" stroke={C.white} strokeWidth="8" />
      {[[48, 120], [232, 300], [30, 300]].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <path fill={C.green} d={`M${x} ${y}c-11 0-19-8-19-18s8-18 19-18 19 8 19 18-8 18-19 18zm-7-2 7 15 7-15z`} />
          <circle cx={x} cy={y - 18} r="7" fill={C.white} />
        </g>
      ))}
      <path d="M108 262q20-30 32-72" fill="none" stroke={C.dark} strokeWidth="4" strokeDasharray="2 9" strokeLinecap="round" />
      <path fill={C.red} d="M150 172c-16 0-27-12-27-26s12-26 27-26 27 12 27 26-11 26-27 26zm-10-3 10 22 10-22z" />
      <circle cx="150" cy="146" r="10" fill={C.white} />
      <rect x="172" y="104" width="70" height="28" rx="14" fill={C.dark} />
      <text x="207" y="123" textAnchor="middle" fontSize="14" fontWeight="700" fill={C.white}>1.2 km</text>
      <circle className="pulse" cx="104" cy="270" r="22" fill={C.blue} opacity=".25" />
      <circle cx="104" cy="270" r="10" fill={C.blue} stroke={C.white} strokeWidth="4" />
      <rect x="18" y="22" width="234" height="40" rx="20" fill={C.white} />
      <circle cx="42" cy="41" r="7" fill="none" stroke={C.dark} strokeWidth="3" />
      <path d="m47 46 6 6" stroke={C.dark} strokeWidth="3" strokeLinecap="round" />
      <text x="62" y="47" fontSize="15" fontWeight="600" fill={C.dark}>Kayaks near me</text>
      <rect y="340" width="270" height="215" rx="26" fill={C.cream} />
      <rect x="115" y="352" width="40" height="5" rx="3" fill="#C9C1AC" />
      <text x="24" y="390" fontSize="18" fontWeight="700" fill={C.dark}>Nearest store</text>
      <text x="24" y="412" fontSize="13" fontWeight="500" fill={C.soft}>1.2 km away · open now</text>
      {["Kayak", "Bike", "Tent"].map((t, i) => (
        <g key={t}>
          <rect x={24 + i * 76} y="428" width="68" height="30" rx="15" fill={i === 0 ? C.green : C.sand} />
          <text x={58 + i * 76} y="448" textAnchor="middle" fontSize="13" fontWeight="600" fill={i === 0 ? C.white : C.dark}>{t}</text>
        </g>
      ))}
      <Button label="See kayaks here" />
      <Progress step={0} />
    </Screen>
  );
}

// 2. Pick the gear: what it is, what's included, price and stock.
function Gear() {
  return (
    <Screen>
      <Header title="Nearest store" />
      <rect x="18" y="64" width="234" height="190" rx="22" fill={C.mint} />
      <path d="M30 210q20-8 40 0t40 0 40 0 40 0 40 0" fill="none" stroke={C.water} strokeWidth="4" strokeLinecap="round" />
      <path d="M36 178q99-58 198 0-99 34-198 0z" fill={C.red} />
      <path d="M36 178q99 16 198 0" fill="none" stroke="#B8301F" strokeWidth="3" />
      <ellipse cx="135" cy="166" rx="24" ry="8" fill={C.dark} />
      <path d="M78 104l114 120" stroke={C.dark} strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="74" cy="100" rx="9" ry="18" transform="rotate(-43 74 100)" fill={C.amber} />
      <ellipse cx="196" cy="228" rx="9" ry="18" transform="rotate(-43 196 228)" fill={C.amber} />
      <text x="22" y="290" fontSize="23" fontWeight="700" fill={C.dark}>Touring kayak</text>
      <text x="22" y="313" fontSize="13" fontWeight="500" fill={C.soft}>Paddle + life jacket included</text>
      <rect x="22" y="330" width="122" height="28" rx="14" fill="none" stroke={C.green} strokeWidth="2" />
      <text x="83" y="349" textAnchor="middle" fontSize="12.5" fontWeight="600" fill={C.green}>3 left in store</text>
      <text x="22" y="420" fontSize="34" fontWeight="700" fill={C.dark}>RM 45</text>
      <text x="125" y="420" fontSize="15" fontWeight="500" fill={C.soft}>/ day</text>
      <Button label="Choose dates" />
      <Progress step={1} />
    </Screen>
  );
}

// 3. Choose dates: a month with the weekend picked, and what it costs.
function Dates() {
  const start = 6; // the 1st falls on a Sunday, so the 14th is a Saturday
  const x = (col: number) => 32 + col * 34.3, y = (row: number) => 128 + row * 27;
  return (
    <Screen>
      <Header title="Pick your dates" />
      {["M", "T", "W", "T", "F", "S", "S"].map((d, i) => (
        <text key={i} x={x(i)} y="100" textAnchor="middle" fontSize="12" fontWeight="600" fill={C.soft}>{d}</text>
      ))}
      <rect x={x(5) - 15} y={y(2) - 15} width={x(6) - x(5) + 30} height="26" rx="13" fill={C.green} />
      {Array.from({ length: 31 }, (_, i) => {
        const cell = i + start, picked = i === 13 || i === 14;
        return (
          <text key={i} x={x(cell % 7)} y={y(Math.floor(cell / 7)) + 2} textAnchor="middle" fontSize="13" fontWeight={picked ? 700 : 500} fill={picked ? C.white : C.dark}>{i + 1}</text>
        );
      })}
      <rect x="18" y="312" width="234" height="132" rx="18" fill={C.sand} />
      <text x="34" y="342" fontSize="16" fontWeight="700" fill={C.dark}>Sat 14 – Sun 15</text>
      <text x="34" y="368" fontSize="13" fontWeight="500" fill={C.soft}>2 days × RM 45</text>
      <text x="236" y="368" textAnchor="end" fontSize="13" fontWeight="700" fill={C.dark}>RM 90</text>
      <path d="M34 384h202" stroke="#D3CAB0" strokeWidth="1.5" />
      <text x="34" y="408" fontSize="13" fontWeight="500" fill={C.soft}>Pick up Saturday, 9:00 AM</text>
      <text x="34" y="428" fontSize="13" fontWeight="500" fill={C.soft}>at the nearest store</text>
      <Button label="Continue to payment" />
      <Progress step={2} />
    </Screen>
  );
}

// 4. Pay: a card, the ways to pay, and the total.
function Pay() {
  const methods = ["Card", "Online banking", "E-wallet"];
  return (
    <Screen>
      <Header title="Payment" />
      <rect x="24" y="68" width="222" height="132" rx="18" fill={C.dark} />
      <circle cx="206" cy="110" r="36" fill={C.green} opacity=".55" />
      <circle cx="222" cy="172" r="24" fill={C.green} opacity=".35" />
      <rect x="44" y="96" width="34" height="26" rx="6" fill={C.amber} />
      <text x="44" y="160" fontSize="17" fontWeight="600" letterSpacing="2" fill={C.white}>•••• 4242</text>
      <text x="44" y="184" fontSize="11.5" fontWeight="500" fill="#B9CFC4">Debit card</text>
      {methods.map((m, i) => (
        <g key={m}>
          <rect x="24" y={222 + i * 50} width="222" height="40" rx="14" fill={i === 0 ? C.white : C.sand} stroke={i === 0 ? C.green : "none"} strokeWidth="2" />
          <circle cx="46" cy={242 + i * 50} r="7" fill="none" stroke={i === 0 ? C.green : C.soft} strokeWidth="2.5" />
          {i === 0 && <circle cx="46" cy="242" r="3.5" fill={C.green} />}
          <text x="64" y={247 + i * 50} fontSize="14" fontWeight="600" fill={C.dark}>{m}</text>
        </g>
      ))}
      <text x="24" y="420" fontSize="15" fontWeight="600" fill={C.soft}>Total</text>
      <text x="246" y="420" textAnchor="end" fontSize="24" fontWeight="700" fill={C.dark}>RM 90.00</text>
      <Button label="Pay RM 90.00" />
      <Progress step={3} />
    </Screen>
  );
}

// A made-up pickup code: three corner squares and a fixed pattern in between.
function Qr({ x, y, size }: { x: number; y: number; size: number }) {
  const n = 11, cell = size / n;
  const corner = (i: number, j: number) => (i < 3 && j < 3) || (i < 3 && j > n - 4) || (i > n - 4 && j < 3);
  const cells: [number, number][] = [];
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) if (!corner(i, j) && (i * 7 + j * 13 + i * j) % 5 < 2) cells.push([i, j]);
  return (
    <g>
      <rect x={x - 10} y={y - 10} width={size + 20} height={size + 20} rx="14" fill={C.white} />
      {[[0, 0], [0, n - 3], [n - 3, 0]].map(([i, j]) => (
        <g key={`${i}-${j}`}>
          <rect x={x + j * cell} y={y + i * cell} width={cell * 3} height={cell * 3} rx="3" fill={C.dark} />
          <rect x={x + (j + 1) * cell} y={y + (i + 1) * cell} width={cell} height={cell} fill={C.white} />
        </g>
      ))}
      {cells.map(([i, j]) => <rect key={`${i}-${j}`} x={x + j * cell} y={y + i * cell} width={cell} height={cell} rx="1.5" fill={C.dark} />)}
    </g>
  );
}

// 5. Done: booked, with a code to show at the store.
function Done() {
  return (
    <Screen bg={C.mint}>
      <circle cx="135" cy="112" r="44" fill={C.green} />
      <path d="m114 112 15 15 28-30" fill="none" stroke={C.white} strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <text x="135" y="196" textAnchor="middle" fontSize="24" fontWeight="700" fill={C.dark}>You&apos;re all set!</text>
      <text x="135" y="222" textAnchor="middle" fontSize="13.5" fontWeight="500" fill={C.soft}>Kayak · Sat 14 – Sun 15</text>
      <Qr x={78} y={256} size={114} />
      <text x="135" y="414" textAnchor="middle" fontSize="13" fontWeight="500" fill={C.soft}>Show this code at the store</text>
      <Button label="Get directions" />
      <Progress step={4} />
    </Screen>
  );
}

export default function EquipScreens() {
  return (
    <div className="slides">
      <Find /><Gear /><Dates /><Pay /><Done /><Find />
    </div>
  );
}
