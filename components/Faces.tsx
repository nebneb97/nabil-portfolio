import Image from "next/image";
import { code } from "@/lib/content";
import Avatar3D from "./Avatar3D";
import EquipScreens from "./EquipScreens";
import ServiceArt from "./ServiceArt";
import TestScreens from "./TestScreens";

export type FaceId = "me" | "photo" | "mcc" | "epibg" | "testing" | "equip" | "what" | "next";

const shots = {
  photo: { src: "/img/nabil-cutout.webp", alt: "Nabil Adib in glasses and a dark suit jacket", w: 356, h: 427 },
  mcc: { src: "/img/media-command-centre.jpg", alt: "Media Command Centre sign-in screen", w: 1200, h: 574 },
  epibg: { src: "/img/epibg-school.jpg", alt: "ePIBG sign-in screen in Malay", w: 1200, h: 549 },
};

// What the floating screen shows on its front, one design per stop.
// "me" is the 3D avatar on the hero; "photo" is the real picture in About.
export function Face({ id, service = "", ...rest }: { id: FaceId; service?: string; "data-k"?: string }) {
  if (id === "me") {
    return (
      <div className="me" {...rest}>
        <span className="layer glow" data-depth="-6" />
        <Avatar3D inSlab={"data-k" in rest} />
      </div>
    );
  }
  if (id === "photo" || id === "mcc" || id === "epibg") {
    const shot = shots[id];
    return (
      <div className={id === "photo" ? "me" : "shot-face"} {...rest}>
        <Image src={shot.src} alt={shot.alt} width={shot.w} height={shot.h} loading="eager" sizes="(max-width: 800px) 95vw, 60vw" draggable={false} />
      </div>
    );
  }
  if (id === "testing") return <div className="qa" {...rest}><TestScreens /></div>;
  if (id === "equip") return <div className="gear" {...rest}><EquipScreens /></div>;
  if (id === "what") return <div className="what" {...rest}><ServiceArt screen={service} /></div>;
  return <div className="next" {...rest}>Your project<br />goes here</div>;
}

const frontIds: FaceId[] = ["me", "photo", "mcc", "epibg", "testing", "equip", "what", "next"];

// The floating screen itself: seven thin layers for thickness, a front and a back.
// The hero's code gets a live visitors line once the count arrives.
const withVisitors = (text: string, visitors: number) => text.replace(/\n}$/, `\n  visitors: ${visitors}, // you included\n}`);

export function Slab({ service, visitors }: { service: string; visitors: number | null }) {
  return (
    <div id="rig" aria-hidden="true">
      <div id="slab">
        {[-8, -5.5, -3, 0, 3, 5.5, 8].map((z) => (
          <div key={z} className="edge" style={{ transform: `translateZ(${z}px)` }} />
        ))}
        <div className="face rear">
          {Object.entries(code).map(([id, text]) => (
            <div key={id} data-k={id}><pre>{id === "me" && visitors ? withVisitors(text, visitors) : text}</pre></div>
          ))}
        </div>
        <div className="face front">
          {frontIds.map((id) => <Face key={id} id={id} data-k={id} service={service} />)}
          <span className="shine" />
        </div>
      </div>
    </div>
  );
}