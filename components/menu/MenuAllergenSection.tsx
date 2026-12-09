import { menuData } from '@/data/menu';

interface MenuAllergenSectionProps {
  data?: typeof menuData.allergenNote;
}

export default function MenuAllergenSection({
  data,
}: MenuAllergenSectionProps) {
  const allergen = data ?? menuData.allergenNote;

  return (
    <section className="px-6 md:px-10 lg:px-3xl bg-background pb-8" aria-labelledby="allergen-heading">
      <div className="menu-allergen">
        <h2 id="allergen-heading" className="menu-allergen-heading">
          {allergen.heading}
        </h2>
        <p className="menu-allergen-desc">{allergen.description}</p>
        <a href={allergen.contactHref} className="menu-allergen-contact">
          {allergen.contactText}
        </a>
      </div>
    </section>
  );
}
