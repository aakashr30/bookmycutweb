import { Scissors, Sparkles, Users, Info, Home, Menu, X } from 'lucide-react';


const Services = () => {
    const services = [
        {
            icon: Scissors,
            title: "Premium Haircuts",
            description: "Professional styling with the latest trends and techniques. Our expert stylists create the perfect look for you."
        },
        {
            icon: Sparkles,
            title: "Beauty Treatments",
            description: "Complete beauty makeovers including facials, makeup, and skincare treatments for that perfect glow."
        },
        {
            icon: Users,
            title: "Self Grooming",
            description: "Personal grooming services including beard styling, eyebrow shaping, and complete grooming packages."
        }
    ];

    return (
        <section id="services" className="services fade-in">
            <h2 className="section-title">Our Services</h2>
            <p style={{ textAlign: 'center', fontSize: '1.2rem', opacity: 0.8, marginBottom: '2rem' }}>
                We're BookCut - providing premium haircut services and self-grooming solutions
            </p>
            <div className="services-grid">
                {services.map((service, index) => (
                    <div key={index} className="service-card">
                        <service.icon className="service-icon" />
                        <h3 className="service-title">{service.title}</h3>
                        <p className="service-description">{service.description}</p>
                    </div>
                ))}
            </div>
        </section>
    );
};
export default Services;