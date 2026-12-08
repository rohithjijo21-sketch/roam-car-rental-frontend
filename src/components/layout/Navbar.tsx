import { Menu, X } from "lucide-react";
import { useState } from "react";
import Button from "../ui/Button";

export default function Navbar() {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="site-header">
            <a className="brand" href="#" aria-label="roam car club home">
                <span className="brand__name">roam.</span>
                <span className="brand__tagline">CAR CLUB</span>
            </a>

            <button
                className="menu-toggle"
                type="button"
                aria-label={menuOpen ? "Close navigation" : "Open navigation"}
                aria-expanded={menuOpen}
                onClick={() => setMenuOpen(!menuOpen)}
            >
                {menuOpen ? <X /> : <Menu />}
            </button>

            <nav className={`main-nav ${menuOpen ? "main-nav--open" : ""}`}>
                <a href="#featured" onClick={() => setMenuOpen(false)}>
                    Find a car
                </a>
                <a href="#how-it-works" onClick={() => setMenuOpen(false)}>
                    The experience
                </a>
                <a href="#hosts" onClick={() => setMenuOpen(false)}>
                    List your car
                </a>
            </nav>

            <div className="header-actions">
                <a href="#footer">Log in</a>
                <Button onClick={() => document.querySelector("#hosts")?.scrollIntoView()}>
                    Get started
                </Button>
            </div>
        </header>
    );
}