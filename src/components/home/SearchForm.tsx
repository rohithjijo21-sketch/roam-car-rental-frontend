import { useState } from "react";
import { CalendarDays, MapPin, Search } from "lucide-react";

export type SearchValues = {
    location: string;
    pickupDate: string;
    returnDate: string;
    rentalType: "self-drive" | "chauffeur";
};

type SearchFormProps = {
    onSearch: (values: SearchValues) => void;
};

export default function SearchForm({ onSearch }: SearchFormProps) {
    const [location, setLocation] = useState("");
    const [pickupDate, setPickupDate] = useState("");
    const [returnDate, setReturnDate] = useState("");
    const [rentalType, setRentalType] =
        useState<SearchValues["rentalType"]>("self-drive");

    function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
        event.preventDefault();

        onSearch({
            location,
            pickupDate,
            returnDate,
            rentalType,
        });
    }

    return (
        <form className="search-form" onSubmit={handleSubmit}>
            <label className="search-field">
                <span className="search-field__label">
                    <MapPin size={14} aria-hidden="true" />
                    Where
                </span>
                <input
                    value={location}
                    onChange={(event) => setLocation(event.target.value)}
                    placeholder="City, airport, or neighborhood"
                    aria-label="Pickup location"
                />
            </label>

            <label className="search-field">
                <span className="search-field__label">
                    <CalendarDays size={14} aria-hidden="true" />
                    When
                </span>
                <span className="date-inputs">
                    <input
                        type="date"
                        value={pickupDate}
                        onChange={(event) => setPickupDate(event.target.value)}
                        aria-label="Pickup date"
                    />
                    <span aria-hidden="true">to</span>
                    <input
                        type="date"
                        value={returnDate}
                        onChange={(event) => setReturnDate(event.target.value)}
                        aria-label="Return date"
                    />
                </span>
            </label>

            <label className="search-field search-field--type">
                <span className="search-field__label">How do you want to ride?</span>
                <select
                    value={rentalType}
                    onChange={(event) =>
                        setRentalType(event.target.value as SearchValues["rentalType"])
                    }
                    aria-label="Rental type"
                >
                    <option value="self-drive">Self-drive</option>
                    <option value="chauffeur">Chauffeur</option>
                </select>
            </label>

            <button className="search-submit" type="submit">
                <Search size={17} aria-hidden="true" />
                Search cars
                <span aria-hidden="true">→</span>
            </button>
        </form>
    );
}