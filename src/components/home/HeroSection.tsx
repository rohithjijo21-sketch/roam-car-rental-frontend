import { ArrowRight } from "lucide-react";
import SearchForm, { type SearchValues } from "./SearchForm";

export type { SearchValues } from "./SearchForm";

type HeroSectionProps = {
  onSearch: (values: SearchValues) => void;
};

export default function HeroSection({ onSearch }: HeroSectionProps) {
  return (
    <section className="hero-wrap" aria-labelledby="hero-title">
      <div className="hero">
        <div className="hero__sun" />
        <div className="hero__land hero__land--back" />
        <div className="hero__land hero__land--middle" />
        <div className="hero__land hero__land--front" />

        <div className="hero__copy">
          <span className="eyebrow-pill">Made for the detour</span>
          <h1 id="hero-title">
            Take the scenic
            <br />
            <em>route.</em>
          </h1>
          <p>
            Find a car that makes getting there
            <br className="desktop-only" /> the best part of the plan.
          </p>

          <a className="button button--primary hero__button" href="#featured">
            Find your drive <ArrowRight size={16} />
          </a>

          <div className="hero__trust">
            Local hosts <span>·</span> Flexible pickup <span>·</span> Real variety
          </div>
        </div>

        <div className="hero-car" aria-hidden="true">
          <div className="hero-car__body" />
          <div className="hero-car__window hero-car__window--one" />
          <div className="hero-car__window hero-car__window--two" />
          <div className="hero-car__light" />

          <div className="hero-car__wheel hero-car__wheel--one">
            <span />
          </div>
          <div className="hero-car__wheel hero-car__wheel--two">
            <span />
          </div>
        </div>
      </div>

      <div className="search-wrap">
        <SearchForm onSearch={onSearch} />
      </div>
    </section>
  );
}