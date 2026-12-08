import { useState } from "react";
import Footer from "../components/layout/Footer";
import Navbar from "../components/layout/Navbar";
import CategorySection from "../components/home/CategorySection";
import FeaturedVehicles from "../components/home/FeaturedVehicles";
import HeroSection, { type SearchValues } from "../components/home/HeroSection";
import HowItWorks from "../components/home/HowItWorks";
import VendorCta from "../components/home/VendorCta";

export default function HomePage() {
    const [searchMessage, setSearchMessage] = useState("");

    function handleSearch(values: SearchValues) {
        const place = values.location.trim() || "your area";
        const type = values.rentalType === "self-drive" ? "self-drive" : "chauffeur";

        setSearchMessage(
            `Showing local ${type} picks near ${place}. Dates can be adjusted later.`,
        );

        document.querySelector("#featured")?.scrollIntoView({ behavior: "smooth" });
    }

    return (
        <>
            <Navbar />
            <main>
                <HeroSection onSearch={handleSearch} />
                <CategorySection />
                <FeaturedVehicles searchMessage={searchMessage} />
                <HowItWorks />
                <VendorCta />
            </main>
            <Footer />
        </>
    );
}