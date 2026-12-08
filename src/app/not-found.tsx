import Link from "next/link";

export default function NotFound() {
  return (
    <section className="section page-section">
      <p className="eyebrow">404 / PAGE NOT FOUND</p>
      <h1 className="page-title">Let’s find<br />your <em>way back.</em></h1>
      <p>This page isn’t here. Return to Blond or get in touch to arrange a visit.</p>
      <Link className="button dark" href="/">Back to Blond <span aria-hidden="true">↗</span></Link>
    </section>
  );
}
