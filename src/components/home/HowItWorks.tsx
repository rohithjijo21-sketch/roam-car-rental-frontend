import { CalendarDays, KeyRound, Search } from "lucide-react";

const steps = [
    {
        icon: Search,
        number: "01",
        title: "Find your car",
        description: "Choose a car and a pickup spot that works for your plans.",
    },
    {
        icon: CalendarDays,
        number: "02",
        title: "Pick your dates",
        description: "Set your schedule and choose self-drive or chauffeur.",
    },
    {
        icon: KeyRound,
        number: "03",
        title: "Hit the road",
        description: "Meet your host, collect the keys, and enjoy the drive.",
    },
];

export default function HowItWorks() {
    return (
        <section className="how-section" id="how-it-works">
            <span className="section-kicker">Simple from start to finish</span>
            <h2>A few easy steps. Then you’re off.</h2>
            <div className="steps-grid">
                {steps.map(({ icon: Icon, number, title, description }) => (
                    <article className="step-card" key={number}>
                        <div className="step-card__top">
                            <span>{number}</span>
                            <Icon size={22} />
                        </div>
                        <h3>{title}</h3>
                        <p>{description}</p>
                    </article>
                ))}
            </div>
        </section>
    );
}