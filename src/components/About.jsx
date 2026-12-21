import { CheckCheck } from "lucide-react";
import aboutImg from "../assets/hero.png"; // agar .jpg / .webp hai to wahi likho

export default function About() {
  const points = [
    "Structured layouts with predictable spacing",
    "Reusable UI blocks across desktop and mobile",
    "Fast iteration from wireframe to production",
  ];

  return (
    <section id="about" className="section container">
      <h2 className="section-title">ABOUT US</h2>
      <div className="two-col">
        <img src={aboutImg} alt="Team meeting" className="frame-img" />
        <div>
          <h3>Focused engineering for web products</h3>
          <p className="muted">
            We turn visual references into maintainable component trees with clear hierarchy.
          </p>
          <ul className="check-list">
            {points.map((text) => (
              <li key={text}>
                <CheckCheck size={18} />
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}