// Partners Component
const Partners = () => {
    return (
        <section id="partners" className="partners fade-in">
            <div className="partners-container">
                <h2 className="section-title">Our Partner Network</h2>
                <p style={{ fontSize: '1.2rem', opacity: 0.8, marginBottom: '3rem' }}>
                    Join our growing network of beauty professionals and salons
                </p>
                <div className="partner-stats">
                    <div className="stat-card">
                        <div className="stat-number">500+</div>
                        <div className="stat-label">Partner Salons</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-number">1000+</div>
                        <div className="stat-label">Certified Stylists</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-number">50+</div>
                        <div className="stat-label">Cities</div>
                    </div>
                    <div className="stat-card">
                        <div className="stat-number">10k+</div>
                        <div className="stat-label">Happy Customers</div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Partners;