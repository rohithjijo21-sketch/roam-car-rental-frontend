import { ArrowUpRight, Heart, Users } from "lucide-react";
import type { Vehicle } from "../../types/vehicle";

type VehicleCardProps = {
    vehicle: Vehicle;
};

export default function VehicleCard({ vehicle }: VehicleCardProps) {
    return (
        <article className="vehicle-card">
            <div
                className="vehicle-card__image"
                style={{ backgroundColor: vehicle.backgroundColor }}
            >
                <span className="vehicle-card__badge">{vehicle.badge}</span>
                <button className="favorite-button" aria-label={`Save ${vehicle.name}`}>
                    <Heart size={17} />
                </button>
                <div
                    className="mini-car"
                    style={{ "--car-color": vehicle.color, "--window-color": vehicle.windowColor } as React.CSSProperties}
                    aria-hidden="true"
                >
                    <div className="mini-car__roof" />
                    <div className="mini-car__body" />
                    <div className="mini-car__window mini-car__window--left" />
                    <div className="mini-car__window mini-car__window--right" />
                    <div className="mini-car__wheel mini-car__wheel--left" />
                    <div className="mini-car__wheel mini-car__wheel--right" />
                </div>
            </div>

            <div className="vehicle-card__details">
                <div>
                    <h3>{vehicle.name}</h3>
                    <p>
                        <Users size={14} /> {vehicle.seats} seats
                        <span>·</span>
                        {vehicle.transmission}
                    </p>
                </div>
                <div className="vehicle-card__price">
                    <strong>${vehicle.pricePerDay}</strong>
                    <span>/ day</span>
                </div>
            </div>
            <a className="vehicle-card__link" href="#search" aria-label={`View ${vehicle.name}`}>
                <ArrowUpRight size={17} />
            </a>
        </article>
    );
}