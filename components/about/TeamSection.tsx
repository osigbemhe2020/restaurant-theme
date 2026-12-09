import { aboutData } from '@/data/about';
import TeamMemberCard from './TeamMemberCard';

interface TeamSectionProps {
  data?: typeof aboutData.team;
}

export default function TeamSection({ data }: TeamSectionProps) {
  const team = data ?? aboutData.team;

  return (
    <section className="about-team" aria-labelledby="team-heading">
      <p className="about-team-eyebrow">{team.eyebrow}</p>
      <h2 id="team-heading" className="about-team-heading">
        {team.heading}
      </h2>

      <div className="about-team-grid">
        {team.members.map((member) => (
          <TeamMemberCard key={member.id} member={member} />
        ))}
      </div>
    </section>
  );
}
