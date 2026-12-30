import { Roll } from "../Text";

const links = [["#work", "Work"], ["#about", "About"], ["#services", "Services"]] as const;

export default function Header({ onMenu }: { onMenu: () => void }) {
  return (
    <header>
      <a href="#top"><Roll>Nabil Adib</Roll></a>
      {/* Green dot: "online", open to work. The label next to it follows the section in view. */}
      <span className="status" aria-hidden="true"><i className="live" /><span id="where"><span>Full Stack Developer</span></span></span>
      <nav aria-label="Main">
        {links.map(([href, label]) => <a key={href} href={href}><Roll>{label}</Roll></a>)}
        <a href="#contact" className="pill"><Roll>Start a project</Roll></a>
      </nav>
      <button id="menu-btn" type="button" onClick={onMenu}>Menu</button>
    </header>
  );
}
