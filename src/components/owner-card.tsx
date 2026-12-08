import { salon } from "@/lib/salon";

export function OwnerCard() {
  return (
    <div className="owner-mark">
      <span className="small">BLOND · ALBANIA</span>
      <span className="monogram" aria-hidden="true">SL</span>
      <span className="signature">{salon.owner}</span>
      <span className="small">OWNER</span>
    </div>
  );
}
