import Image from 'next/image';
import type { ReactNode } from 'react';
import { contactPageData } from '@/data/contact';

export default function VisitSection() {
  const { visit } = contactPageData;
  return <section className="contact-visit">
    <h2>{visit.heading}</h2>
    <Image className="contact-visit-image" src={visit.image} alt={visit.imageAlt} width={1200} height={700} />
    <div className="contact-visit-columns">
      <InfoBlock title="COME OVER"><p>{visit.address[0]}</p><a href="https://maps.google.com/?q=14+Palm+Avenue+Lekki+Phase+1+Lagos">Get directions ↗</a></InfoBlock>
      <InfoBlock title="OPEN HOURS">{visit.hours.map((hour) => <p key={hour}>{hour}</p>)}</InfoBlock>
    </div>
    <div className="contact-visit-contact"><p><a href="tel:+2348005550142">{visit.phone}</a><br /><a href={`mailto:${visit.email}`}>{visit.email}</a></p>
      <div className="contact-socials"><a href="#instagram">Instagram ↗</a><a href="#tiktok">TikTok ↗</a><a href="#facebook">Facebook ↗</a></div>
      <p>{visit.accessibility}</p>
    </div>
  </section>;
}

function InfoBlock({ title, children }: { title: string; children: ReactNode }) {
  return <div className="contact-info-block"><h3>{title}</h3>{children}</div>;
}
