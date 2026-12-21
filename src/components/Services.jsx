import { Layers, Compass, Layout, ShieldCheck } from "lucide-react";
import servicesImg from "../assets/hero.png";

const items = [
  { icon: Layers, title: "Component Systems", desc: "Consistent tokens, cards, and section wrappers." },
  { icon: Compass, title: "Information Flow", desc: "Clear navigation paths from hero to inquiry." },
  { icon: Layout, title: "Responsive Grids", desc: "Fluid multi-column layouts that stack cleanly." },
  { icon: ShieldCheck, title: "Maintainable Code", desc: "Readable state and predictable styling rules." },
];

export default function Services() {
  return (
    <section id="services" className="section container">
      <h2 className="section-title">SERVICES</h2>
      <div className="two-col">
        <div className="service-list">
          {items.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="service-row">
              <span className="service-icon"><Icon size="{18}"/></span>
              <div>
                <h4>{title}</h4>
                <p className="muted">{desc}</p>
              </div>
            </div>
          ))}
        </div>
        <img src={servicesImg} alt="Workspace desk" className="frame-img" />
      </div>
    </section>
  );
}