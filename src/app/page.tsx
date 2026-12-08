import Link from "next/link";
import { InstagramLink } from "@/components/instagram-link";
import { OwnerCard } from "@/components/owner-card";
import { RibbonArt } from "@/components/ribbon-art";

export default function HomePage() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow"><span className="line" /> WOMEN’S SALON · ALBANIA</p>
          <h1 id="hero-title">A little time<br />for <em>you.</em></h1>
          <p className="intro">Welcome to Blond.<br />Your next salon visit starts here.</p>
          <Link className="button dark" href="/book">Let’s arrange your visit <span aria-hidden="true">↗</span></Link>
          <InstagramLink className="quiet">Discover Blond on Instagram</InstagramLink>
        </div>
        <RibbonArt />
      </section>
      <div className="intro-strip">
        <span>A SALON IN ALBANIA.</span><p>A moment to pause.<br />A place to begin again.</p>
        <Link href="/about">Meet Blond <span aria-hidden="true">↗</span></Link>
      </div>
      <section className="people section" aria-labelledby="people-title">
        <div className="section-label"><span>01 / OUR PEOPLE</span><span>THE PERSON BEHIND BLOND</span></div>
        <div className="people-grid">
          <OwnerCard />
          <div className="people-copy">
            <p className="eyebrow">MEET THE OWNER</p>
            <h2 id="people-title">Silvana<br /><em>Llane.</em></h2>
            <p>Meet Silvana Llane, the owner of Blond.</p>
            <p>Get to know the salon and start planning your next visit.</p>
            <Link className="text-link" href="/about">The people behind Blond <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>
      <section className="products section" aria-labelledby="products-title">
        <div className="section-label"><span>02 / THE PRODUCT EDIT</span><span>MORE TO COME</span></div>
        <div className="products-grid">
          <h2 id="products-title">Beyond the<br /><em>salon chair.</em></h2>
          <div><p className="eyebrow">OUR PRODUCT SELECTION</p><p>We’re preparing this part of the Blond story.</p>
            <Link className="text-link" href="/products">Explore the product edit <span aria-hidden="true">↗</span></Link>
          </div>
        </div>
      </section>
      <section className="visit section" aria-labelledby="visit-title">
        <p className="eyebrow">YOUR NEXT VISIT</p>
        <h2 id="visit-title">See you at <em>Blond.</em></h2>
        <Link className="button light" href="/book">Arrange a visit <span aria-hidden="true">↗</span></Link>
      </section>
    </>
  );
}
