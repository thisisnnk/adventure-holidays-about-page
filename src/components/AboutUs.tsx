import { motion } from "framer-motion";
import aboutImage from "@/assets/about-landscape.jpg";

const appleEase = [0.22, 1, 0.36, 1] as const;

const AboutUs = () => {
  return (
    <section style={{ paddingTop: '120px', paddingBottom: '120px' }}>
      <div className="section-container">
        <div
          className="grid grid-cols-1 lg:grid-cols-2 items-center"
          style={{ gap: '80px' }}
        >
          {/* Left — Image */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: appleEase }}
          >
            <div
              style={{
                borderRadius: '24px',
                overflow: 'hidden',
                boxShadow: '0 20px 60px rgba(0,0,0,0.08)',
              }}
            >
              <img
                src={aboutImage}
                alt="Breathtaking mountain landscape with morning mist and a winding river"
                className="w-full object-cover"
                style={{ height: '560px' }}
                loading="lazy"
              />
            </div>
          </motion.div>

          {/* Right — Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: appleEase, delay: 0.15 }}
          >
            <h2 className="heading-primary" style={{ marginBottom: '1rem' }}>About Us</h2>
            <div style={{ width: '60px', height: '3px', background: '#1D1D1F', borderRadius: '2px', marginBottom: '2rem' }} />
            <p className="text-body" style={{ marginBottom: '1.5rem' }}>
              Adventure Holidays is a trusted travel company focused on creating meaningful travel
              experiences, not just fixed tour plans.
            </p>
            <p className="text-body">
              <strong>With the trust of over 25,000 travellers</strong>, we offer well-planned journeys
              that are comfortable, personal, and connected to nature. From safe and reliable
              transportation to clean, quality vegetarian and non-vegetarian food, we take <strong>complete care of every travel detail</strong> so our guests can enjoy a smooth
              and stress-free holiday.
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
