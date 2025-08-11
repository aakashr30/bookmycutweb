// About Component
const About = () => {
    return (
        <section id="about" className="about fade-in">
            <h2 className="section-title">About Us</h2>
            <div className="about-content">
                <div>
                    <p className="about-text">
                        BookMyCut is revolutionizing the beauty and grooming industry with innovative
                        technology and premium services. We connect customers with the best stylists
                        and salons in their area, making beauty accessible and convenient.
                    </p>
                    <ul className="about-features">
                        <li>AI-powered style recommendations</li>
                        <li>Real-time booking system</li>
                        <li>Certified professional stylists</li>
                        <li>Premium quality products</li>
                        <li>Customer satisfaction guarantee</li>
                    </ul>
                </div>
                <div>
                    <p className="about-text">
                        Our mission is to make everyone look and feel their best through personalized
                        beauty experiences. With cutting-edge technology and a network of skilled
                        professionals, we're setting new standards in the beauty industry.
                    </p>
                </div>
            </div>
        </section>
    );
};

export default About;