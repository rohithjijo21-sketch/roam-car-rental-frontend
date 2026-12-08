import { ArrowUpRight } from "lucide-react";
import { vehicles } from "../../data/vehicles";
import VehicleCard from "../ui/VehicleCard";

type FeaturedVehiclesProps = {
    searchMessage?: string;
};

export default function FeaturedVehicles({
    searchMessage,
}: FeaturedVehiclesProps) {
    return (
        <section className="featured-section" id="featured">
            <div className="section-heading section-heading--row">
                <div>
                    <span className="section-kicker">A few good options</span>
                    <h2>Your weekend called.</h2>
                    <p>{searchMessage ?? "It wants something with a little more character."}</p>
                </div>
                <a className="text-link" href="#categories">
                    See all cars <ArrowUpRight size={16} />
                </a>
            </div>

            <div className="vehicle-grid">
                {vehicles.map((vehicle) => (
                    <VehicleCard key={vehicle.id} vehicle={vehicle} />
                ))}
            </div>
        </section>
    );
}