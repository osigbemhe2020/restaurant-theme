interface PhilosophyPrincipleProps {
  principle: {
    number: string;
    title: string;
    description: string;
  };
}

export default function PhilosophyPrinciple({
  principle,
}: PhilosophyPrincipleProps) {
  return (
    <div className="about-principle-item">
      <span className="about-principle-number">{principle.number}</span>
      <div className="about-principle-content">
        <h3 className="about-principle-title">{principle.title}</h3>
        <p className="about-principle-desc">{principle.description}</p>
      </div>
    </div>
  );
}
