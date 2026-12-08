import type { Metadata } from "next";
import { InstagramLink } from "@/components/instagram-link";
import { getBookingDestination } from "@/lib/booking";
import { salon } from "@/lib/salon";

export const metadata: Metadata = { title: "Arrange a visit" };
export const dynamic = "force-dynamic";

export default function BookingPage() {
  const booking = getBookingDestination(process.env.BOOKING_URL, salon.instagramUrl);
  const online = booking.kind === "provider";

  return (
    <section className="visit section page-section" aria-labelledby="visit-title">
      <div className="section-label"><span>YOUR NEXT VISIT</span><span>LET’S MAKE TIME</span></div>
      <div className="visit-grid">
        <div>
          <h1 className="page-title" id="visit-title">See you<br />at <em>Blond.</em></h1>
          <p>{online ? "Choose your service and check availability on our booking page." : "Appointments are currently arranged directly with the salon. Send us a message to get started."}</p>
          <a className="button light" href={booking.href} target="_blank" rel="noopener noreferrer">
            {online ? "Continue to booking" : "Enquire on Instagram"} <span aria-hidden="true">↗</span>
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <p className="booking-note">{online ? "Your appointment is confirmed when you complete the booking and receive confirmation from our booking provider." : "Your appointment is confirmed once the salon agrees a date and time with you."}</p>
        </div>
        <div className="visit-details">
          <div><span className="small">FIND US ON INSTAGRAM</span><InstagramLink>@{salon.instagramHandle}</InstagramLink></div>
          <div><span className="small">BASED IN</span><p>{salon.country}</p></div>
          <div><span className="small">BEFORE YOU VISIT</span><p>Message us for services, prices,<br />directions and availability.</p></div>
        </div>
      </div>
    </section>
  );
}
