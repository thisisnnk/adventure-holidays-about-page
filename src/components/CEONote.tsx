import { motion } from "framer-motion";
import ceoImage from "@/assets/ceo-placeholder.png";

const appleEase = [0.22, 1, 0.36, 1] as const;

const CEONote = () => {
  return (
    <section style={{ paddingTop: '120px', paddingBottom: '120px' }}>
      <div className="section-container">
        <div
          className="grid grid-cols-1 lg:grid-cols-2 items-center"
          style={{ gap: '80px' }}
        >
          {/* Left — Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: appleEase }}
          >
            <span
              className="block font-body"
              style={{
                fontSize: '0.75rem',
                fontWeight: 500,
                textTransform: 'uppercase',
                letterSpacing: '0.2em',
                color: '#86868B',
                marginBottom: '0.75rem',
              }}
            >
              CEO Note
            </span>
            <h2 className="heading-primary" style={{ marginBottom: '1rem', lineHeight: 0.9 }}>Our Mission for the Future</h2>
            <div style={{ width: '60px', height: '3px', background: '#1D1D1F', borderRadius: '2px', marginBottom: '2rem' }} />
            <p className="text-body" style={{ marginBottom: '1.5rem' }}>
              At Adventure Holidays, we are not built like a regular travel agency. We are designed
              to plan, manage, and execute travel programs that require clarity, control, and
              accountability. For us, travel is not just about selling packages—it is about <strong>delivering well-managed journeys</strong> that work smoothly from start to finish.
            </p>
            <p className="text-body">
              Our Mission is to become a trusted large-scale travel solutions provider by 2027,
              supporting a growing <strong>COMMUNITY OF OVER 100,000 TRAVELLERS</strong> across varied
              travel needs. We are <strong>structured to handle complex travel requirements</strong> at any
              scale or purpose, with the level of precision, coordination, and reliability expected
              by institutions, organizations, and professional groups.
            </p>
            <div className="text-body" style={{ marginTop: '1.5rem', fontWeight: 600, color: '#1D1D1F', textAlign: 'right', lineHeight: 1.2 }}>
              - Kishore
              <span style={{ display: 'block', fontSize: '0.9rem', fontWeight: 400, color: '#6E6E73' }}>Founder & MD</span>
            </div>
          </motion.div>

          {/* Right — CEO Image */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, ease: appleEase, delay: 0.15 }}
            className="flex justify-center"
          >
            <div
              className="apple-card"
              style={{ padding: '2rem', display: 'inline-block' }}
            >
              <img
                src={ceoImage}
                alt="CEO of Adventure Holidays"
                className="object-contain"
                style={{ width: '320px', height: 'auto', borderRadius: '16px' }}
                loading="lazy"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default CEONote;
