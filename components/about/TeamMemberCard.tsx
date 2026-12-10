import Image from 'next/image';

import { Reveal } from '@/components/animate/reveal';

interface TeamMemberCardProps {
  member: {
    id: string;
    name: string;
    role: string;
    bio: string;
    image: {
      src: string;
      alt: string;
    };
  };
}

export default function TeamMemberCard({ member }: TeamMemberCardProps) {
  return (
    <Reveal className="app-reveal-full-height" distance={14}>
    <article className={`about-team-card group`}>
      <div className="about-team-image-wrap">
        <Image
          src={member.image.src}
          alt={member.image.alt}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1024px) 260px, 416px"
          className="site-image-zoom"
        />
      </div>

      <div className="about-team-info">
        <h3 className="about-team-name">{member.name}</h3>
        <p className="about-team-role">{member.role}</p>
        <p className="about-team-bio">{member.bio}</p>
      </div>
    </article>
    </Reveal>
  );
}
