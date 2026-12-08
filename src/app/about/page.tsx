import type { Metadata } from "next";
import Link from "next/link";
import { InstagramLink } from "@/components/instagram-link";
import { OwnerCard } from "@/components/owner-card";

export const metadata: Metadata = { title: "Our people" };

export default function AboutPage() {
  return (
    <section className="people section page-section" aria-labelledby="about-title">
      <div className="section-label"><span>OUR PEOPLE</span><span>THE PERSON BEHIND BLOND</span></div>
      <div className="people-grid">
        <OwnerCard />
        <div className="people-copy">
          <p className="eyebrow">MEET THE OWNER</p>
          <h1 className="page-title" id="about-title">Silvana<br /><em>Llane.</em></h1>
          <p>Meet Silvana Llane, the owner of Blond, a women’s salon in Albania.</p>
          <p>Get to know the salon through our Instagram, or get in touch to talk about your next visit.</p>
          <InstagramLink className="text-link">A closer look at Blond</InstagramLink>
          <div className="page-action"><Link className="button dark" href="/book">Arrange a visit <span aria-hidden="true">↗</span></Link></div>
        </div>
      </div>
    </section>
  );
}
