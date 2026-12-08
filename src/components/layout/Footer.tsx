export default function Footer() {
    return (
        <footer className="site-footer" id="footer">
            <div>
                <a className="brand brand--footer" href="#">
                    <span className="brand__name">roam.</span>
                    <span className="brand__tagline">CAR CLUB</span>
                </a>
                <p>Good cars. Great detours. Better stories.</p>
            </div>

            <div className="footer-links">
                <a href="#featured">Find a car</a>
                <a href="#how-it-works">The experience</a>
                <a href="#hosts">List your car</a>
            </div>

            <small>© 2025 roam. Car Club · Frontend concept</small>
        </footer>
    );
}