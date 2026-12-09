import Link from 'next/link';

export default function BlogNextMeal() {
  return <section className="blog-next-meal">
    <p>YOUR NEXT GOOD MEAL</p><h2>Come hungry. Leave happy.</h2>
    <p>Pull up a chair, pick up a treat, or let us bring the good stuff to you.</p>
    <Link href="/menu">Explore the menu →</Link>
  </section>;
}
