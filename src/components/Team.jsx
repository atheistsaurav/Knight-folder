const members = [
  { name: "Member One", role: "Lead Architect", bio: "Owns frontend structure and performance budgets." },
  { name: "Member Two", role: "Product Designer", bio: "Shapes typography, grids, and visual rhythm." },
  { name: "Member Three", role: "UI Engineer", bio: "Builds accessible interactions and motion polish." },
];

export default function Team() {
  return (
    <section id="team" className="section container">
      <h2 className="section-title">Team Members</h2>
      <div className="three-col">
        {members.map((m) => (
          <article key={m.name} className="team-card">
            <div className="avatar-placeholder">{m.name[0]}</div>
            <h4>{m.name}</h4>
            <span className="role">{m.role}</span>
            <p className="muted">{m.bio}</p>
          </article>
        ))}
      </div>
    </section>
  );
}