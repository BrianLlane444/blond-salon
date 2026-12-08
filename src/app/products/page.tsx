import type { Metadata } from "next";
import { InstagramLink } from "@/components/instagram-link";

export const metadata: Metadata = { title: "Products" };

export default function ProductsPage() {
  return (
    <section className="products section page-section" aria-labelledby="products-title">
      <div className="section-label"><span>THE PRODUCT EDIT</span><span>MORE TO COME</span></div>
      <div className="products-grid">
        <h1 className="page-title" id="products-title">Beyond the<br /><em>salon chair.</em></h1>
        <div>
          <p className="eyebrow">OUR PRODUCT SELECTION</p>
          <p>We’re preparing this part of the Blond story.</p>
          <p>For now, ask us about products during your visit or send us a message.</p>
          <InstagramLink className="text-link">Ask Blond</InstagramLink>
        </div>
      </div>
    </section>
  );
}
