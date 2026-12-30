// The cloud testing platform: testers move each test through stages and mark it passed or
// failed. Three screens slide by themselves (timing: @keyframes qa in app/globals.css); the first
// is repeated at the end so the loop restarts without a jump. Names and numbers are only for show.

const C = { bg: "#F4FBFF", panel: "#FFFFFF", line: "#DCEAF3", col: "#E8F4FB", ink: "#06202E", soft: "#5B7385", sky: "#38BDF8" };
const TONE = { pass: ["#DCFCE7", "#166534"], fail: ["#FEE2E2", "#B91C1C"], live: ["#FEF3C7", "#92400E"], wait: ["#E0F2FE", "#075985"] } as const;
const DOT = { pass: "#16A34A", fail: "#DC2626", live: "#F59E0B", wait: "#7CC4E8" } as const;
type Tone = keyof typeof TONE;
const PEOPLE = [["AF", "#0EA5E9"], ["NK", "#F59E0B"], ["ZR", "#16A34A"]] as const;

function Chip({ x, y, label, tone }: { x: number; y: number; label: string; tone: Tone }) {
  const w = label.length * 6.6 + 20;
  return (
    <g>
      <rect x={x} y={y} width={w} height="20" rx="10" fill={TONE[tone][0]} />
      <text x={x + w / 2} y={y + 14} textAnchor="middle" fontSize="11" fontWeight="700" fill={TONE[tone][1]}>{label}</text>
    </g>
  );
}

function Avatar({ cx, cy, r = 13, who }: { cx: number; cy: number; r?: number; who: number }) {
  const [initials, colour] = PEOPLE[who];
  return (
    <g>
      <circle cx={cx} cy={cy} r={r} fill={colour} stroke="#FFF" strokeWidth="2.5" />
      <text x={cx} y={cy + r * 0.34} textAnchor="middle" fontSize={r * 0.78} fontWeight="700" fill="#FFF">{initials}</text>
    </g>
  );
}

// App bar with tabs; the underlined tab says which screen this is.
function Frame({ tab, children }: { tab: number; children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 640 400" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      <rect width="640" height="400" fill={C.bg} />
      <rect width="640" height="52" fill={C.panel} />
      <path d="M0 52h640" stroke={C.line} strokeWidth="2" />
      <rect x="20" y="16" width="20" height="20" rx="6" fill={C.sky} />
      <path d="m25 26 4 4 7-8" stroke="#FFF" strokeWidth="2.5" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <text x="50" y="31" fontSize="15" fontWeight="700" fill={C.ink}>Test runs</text>
      {["Board", "Run", "Report"].map((t, i) => {
        const x = 200 + i * 80, on = i === tab;
        return (
          <g key={t}>
            <text x={x} y="31" textAnchor="middle" fontSize="13.5" fontWeight={on ? 700 : 500} fill={on ? C.ink : C.soft}>{t}</text>
            {on && <rect x={x - 24} y="47" width="48" height="5" rx="2.5" fill={C.sky} />}
          </g>
        );
      })}
      {PEOPLE.map((_, i) => <Avatar key={i} cx={566 + i * 22} cy={26} who={i} />)}
      {children}
    </svg>
  );
}

function Card({ x, y, title, children }: { x: number; y: number; title: string; children?: React.ReactNode }) {
  return (
    <g>
      <rect x={x} y={y} width="125" height="58" rx="10" fill={C.panel} stroke={C.line} strokeWidth="1.5" />
      <text x={x + 12} y={y + 22} fontSize="13" fontWeight="600" fill={C.ink}>{title}</text>
      {children}
    </g>
  );
}

// 1. Board: every test, in the stage it has reached.
function Board() {
  const cols = [["Requested", 3], ["Assigned", 2], ["Testing", 2], ["Done", 3]] as const;
  const cx = (i: number) => 20 + i * 153;
  const row = (r: number) => 108 + r * 68;
  const bar = (x: number, y: number, part: number) => (
    <>
      <rect x={x + 12} y={y + 32} width="101" height="6" rx="3" fill={C.col} />
      <rect x={x + 12} y={y + 32} width={101 * part} height="6" rx="3" fill={DOT.live} />
    </>
  );
  return (
    <Frame tab={0}>
      {cols.map(([name, count], i) => (
        <g key={name}>
          <rect x={cx(i)} y="68" width="141" height="316" rx="14" fill={C.col} />
          <text x={cx(i) + 14} y="93" fontSize="13" fontWeight="700" fill={C.ink}>{name}</text>
          <circle cx={cx(i) + 124} cy="89" r="10" fill={C.panel} />
          <text x={cx(i) + 124} y="93" textAnchor="middle" fontSize="11" fontWeight="700" fill={C.soft}>{count}</text>
        </g>
      ))}
      <Card x={cx(0) + 8} y={row(0)} title="Search"><Chip x={cx(0) + 20} y={row(0) + 30} label="Requested" tone="wait" /></Card>
      <Card x={cx(0) + 8} y={row(1)} title="Export report"><Chip x={cx(0) + 20} y={row(1) + 30} label="Requested" tone="wait" /></Card>
      <Card x={cx(0) + 8} y={row(2)} title="Dark mode"><Chip x={cx(0) + 20} y={row(2) + 30} label="Requested" tone="wait" /></Card>
      {[["User profile", 0], ["Settings", 1]].map(([t, who], r) => (
        <Card key={t} x={cx(1) + 8} y={row(r)} title={t as string}>
          <Avatar cx={cx(1) + 29} cy={row(r) + 40} r={9} who={who as number} />
          <text x={cx(1) + 44} y={row(r) + 44} fontSize="11" fontWeight="500" fill={C.soft}>assigned</text>
        </Card>
      ))}
      <Card x={cx(2) + 8} y={row(0)} title="Checkout">
        <circle className="pulse" cx={cx(2) + 118} cy={row(0) + 17} r="9" fill={DOT.live} opacity=".3" />
        <circle cx={cx(2) + 118} cy={row(0) + 17} r="4" fill={DOT.live} />
        {bar(cx(2) + 8, row(0), 6 / 7)}
        <text x={cx(2) + 20} y={row(0) + 52} fontSize="10.5" fontWeight="500" fill={C.soft}>Step 6 of 7</text>
      </Card>
      <Card x={cx(2) + 8} y={row(1)} title="Cart">
        {bar(cx(2) + 8, row(1), 2 / 5)}
        <text x={cx(2) + 20} y={row(1) + 52} fontSize="10.5" fontWeight="500" fill={C.soft}>Step 2 of 5</text>
      </Card>
      <Card x={cx(3) + 8} y={row(0)} title="Login flow"><Chip x={cx(3) + 20} y={row(0) + 30} label="✓ Passed" tone="pass" /></Card>
      <Card x={cx(3) + 8} y={row(1)} title="Sign-up"><Chip x={cx(3) + 20} y={row(1) + 30} label="✗ Failed" tone="fail" /></Card>
      <Card x={cx(3) + 8} y={row(2)} title="Password reset"><Chip x={cx(3) + 20} y={row(2) + 30} label="✓ Passed" tone="pass" /></Card>
    </Frame>
  );
}

// 2. Run: one test step by step, and the tester marking the result.
function Run() {
  const steps = ["Add item to cart", "Open the cart", "Apply a voucher", "Enter the address", "Choose payment", "Pay with card", "See the confirmation"];
  const now = 5;
  return (
    <Frame tab={1}>
      <rect x="20" y="68" width="400" height="316" rx="14" fill={C.panel} />
      <text x="40" y="102" fontSize="20" fontWeight="700" fill={C.ink}>Checkout flow</text>
      <Chip x={190} y={87} label="Testing" tone="live" />
      <text x="40" y="124" fontSize="12" fontWeight="500" fill={C.soft}>Step 6 of 7 · started 10:24</text>
      <rect x="40" y="136" width="360" height="8" rx="4" fill={C.col} />
      <rect x="40" y="136" width={360 * 6 / 7} height="8" rx="4" fill={C.sky} />
      {steps.map((s, i) => {
        const y = 170 + i * 29;
        return (
          <g key={s}>
            {i < now && <><circle cx="52" cy={y} r="9" fill={DOT.pass} /><path d={`m47.5 ${y} 3 3 6-6.5`} stroke="#FFF" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round" /></>}
            {i === now && <><circle className="pulse" cx="52" cy={y} r="13" fill={DOT.live} opacity=".3" /><circle cx="52" cy={y} r="9" fill={DOT.live} /></>}
            {i > now && <circle cx="52" cy={y} r="8" fill="none" stroke={C.line} strokeWidth="2.5" />}
            <text x="72" y={y + 4.5} fontSize="13" fontWeight={i === now ? 700 : 500} fill={i > now ? C.soft : C.ink}>{s}</text>
            {i === now && <text x="400" y={y + 4.5} textAnchor="end" fontSize="11.5" fontWeight="700" fill="#92400E">running</text>}
          </g>
        );
      })}
      <rect x="432" y="68" width="188" height="316" rx="14" fill={C.panel} />
      <text x="452" y="98" fontSize="12" fontWeight="600" fill={C.soft}>Tester</text>
      <Avatar cx={468} cy={126} r={16} who={0} />
      <text x="494" y="122" fontSize="13" fontWeight="700" fill={C.ink}>On this test</text>
      <text x="494" y="138" fontSize="11" fontWeight="500" fill={C.soft}>since 10:24</text>
      <text x="452" y="186" fontSize="12" fontWeight="600" fill={C.soft}>Update result</text>
      <rect x="448" y="198" width="156" height="40" rx="12" fill={DOT.pass} />
      <text x="526" y="223" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFF">✓ Mark passed</text>
      <rect x="449" y="248" width="154" height="40" rx="12" fill="#FFF" stroke={DOT.fail} strokeWidth="2" />
      <text x="526" y="273" textAnchor="middle" fontSize="13.5" fontWeight="700" fill={TONE.fail[1]}>✗ Mark failed</text>
      <text x="526" y="320" textAnchor="middle" fontSize="12" fontWeight="600" fill={C.soft}>+ Add a note</text>
    </Frame>
  );
}

// 3. Report: how the round is going, and what just changed.
function Report() {
  const parts: [Tone, string, number][] = [["pass", "Passed", 18], ["fail", "Failed", 3], ["live", "Testing", 2], ["wait", "Waiting", 4]];
  const total = parts.reduce((n, [, , v]) => n + v, 0), r = 58, circ = 2 * Math.PI * r;
  let done = 0;
  const feed: [Tone, string, string, string][] = [
    ["pass", "Login flow passed", "by AF", "2m"],
    ["fail", "Sign-up failed at step 3", "sent back to the developers", "9m"],
    ["live", "Checkout moved to Testing", "by NK", "15m"],
    ["wait", "User profile assigned", "to ZR", "1h"],
  ];
  return (
    <Frame tab={2}>
      <rect x="20" y="68" width="250" height="316" rx="14" fill={C.panel} />
      <text x="40" y="98" fontSize="15" fontWeight="700" fill={C.ink}>This round</text>
      {parts.map(([tone, , v]) => {
        const len = (v / total) * circ, off = done;
        done += len;
        return <circle key={tone} cx="145" cy="196" r={r} fill="none" stroke={DOT[tone]} strokeWidth="20" strokeDasharray={`${len - 2} ${circ - len + 2}`} strokeDashoffset={-off} transform="rotate(-90 145 196)" />;
      })}
      <text x="145" y="200" textAnchor="middle" fontSize="26" fontWeight="700" fill={C.ink}>86%</text>
      <text x="145" y="218" textAnchor="middle" fontSize="11" fontWeight="500" fill={C.soft}>pass rate</text>
      {parts.map(([tone, label, v], i) => {
        const x = 40 + (i % 2) * 112, y = 300 + Math.floor(i / 2) * 34;
        return (
          <g key={label}>
            <circle cx={x + 5} cy={y - 4} r="5" fill={DOT[tone]} />
            <text x={x + 16} y={y} fontSize="12.5" fontWeight="500" fill={C.soft}>{label}</text>
            <text x={x + 96} y={y} textAnchor="end" fontSize="13" fontWeight="700" fill={C.ink}>{v}</text>
          </g>
        );
      })}
      <rect x="282" y="68" width="338" height="316" rx="14" fill={C.panel} />
      <text x="302" y="98" fontSize="15" fontWeight="700" fill={C.ink}>Latest updates</text>
      {feed.map(([tone, what, who, when], i) => {
        const y = 134 + i * 62;
        return (
          <g key={what}>
            {i > 0 && <path d={`M302 ${y - 26}h298`} stroke={C.line} strokeWidth="1.5" />}
            <circle cx="308" cy={y - 4} r="6" fill={DOT[tone]} />
            <text x="324" y={y} fontSize="13.5" fontWeight="700" fill={C.ink}>{what}</text>
            <text x="324" y={y + 18} fontSize="11.5" fontWeight="500" fill={C.soft}>{who}</text>
            <text x="600" y={y} textAnchor="end" fontSize="11.5" fontWeight="500" fill={C.soft}>{when}</text>
          </g>
        );
      })}
    </Frame>
  );
}

export default function TestScreens() {
  return (
    <div className="slides">
      <Board /><Run /><Report /><Board />
    </div>
  );
}
