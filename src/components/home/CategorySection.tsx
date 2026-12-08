import { categories } from "../../data/categories";

export default function CategorySection() {
    return (
        <section className="category-section" id="categories">
            <div className="section-heading">
                <div>
                    <span className="section-kicker">Pick your mood</span>
                    <h2>Find your kind of drive</h2>
                    <p>From city escapes to unforgettable weekends away.</p>
                </div>
            </div>

            <div className="category-grid">
                {categories.map((category) => (
                    <a
                        href="#featured"
                        className="category-card"
                        key={category.name}
                        style={
                            {
                                "--category-bg": category.background,
                                "--car-color": category.car,
                                "--window-color": category.windows,
                            } as React.CSSProperties
                        }
                    >
                        <span className="category-card__badge">{category.badge}</span>
                        <div className="mini-car" aria-hidden="true">
                            <div className="mini-car__roof" />
                            <div className="mini-car__body" />
                            <div className="mini-car__window mini-car__window--left" />
                            <div className="mini-car__window mini-car__window--right" />
                            <div className="mini-car__wheel mini-car__wheel--left" />
                            <div className="mini-car__wheel mini-car__wheel--right" />
                        </div>
                        <span className="category-card__name">{category.name}</span>
                    </a>
                ))}
            </div>
        </section>
    );
}