import { ArrowRight, CarFront } from "lucide-react";

export default function VendorCta() {
    return (
        <section className="host-cta" id="hosts">
            <div className="host-cta__icon">
                <CarFront size={27} />
            </div>
            <div className="host-cta__copy">
                <span className="section-kicker">For local hosts</span>
                <h2>Your car has places to be.</h2>
                <p>Share it with people who’ll appreciate the drive.</p>
            </div>
            <a className="button button--dark" href="#footer">
                Become a host <ArrowRight size={16} />
            </a>
        </section>
    );
}