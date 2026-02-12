import { motion } from "framer-motion";
import { useCountUp } from "@/hooks/use-scroll-animation";

const appleEase = [0.22, 1, 0.36, 1] as const;

/* ── Data ── */
interface AchievementItem {
  icon: string;
  value: number;
  suffix?: string;
  label: string;
}

interface CategoryData {
  emoji: string;
  title: string;
  description: string;
  items: AchievementItem[];
}

const categories: CategoryData[] = [
  {
    emoji: "🚍",
    title: "Tours Organized",
    description:
      "A proven track record of delivering well-planned group tours, college trips, corporate retreats, and independent travel across India.",
    items: [
      { icon: "🗺️", value: 1500, label: "Successful Trips organized across South India" },
      { icon: "🎓", value: 1000, label: "College IV Tours handled with full satisfaction" },
      { icon: "🏢", value: 350, label: "Corporate Retreats and team outings managed" },
      { icon: "🧳", value: 100, label: "Free Independent Tours" },
    ],
  },
  {
    emoji: "👥",
    title: "Customer Reach",
    description:
      "Building lasting relationships through consistently excellent service, earning trust across thousands of happy travelers.",
    items: [
      { icon: "😊", value: 25000, label: "Happy Travelers served" },
      { icon: "🔄", value: 92, suffix: "%", label: "Repeat or Referred Clients" },
      { icon: "⭐", value: 98, suffix: "%", label: "Positive Feedback across platforms" },
    ],
  },
  {
    emoji: "⏱️",
    title: "Experience",
    description:
      "A decade of expertise in managing travel at scale—crafting custom itineraries for groups of all sizes.",
    items: [
      { icon: "📅", value: 10, label: "Years completed in travel and tourism" },
      { icon: "👥", value: 700, label: "Travelers handled in single groups" },
      { icon: "📋", value: 60000, label: "Custom Itineraries crafted" },
    ],
  },
];

/* ── Metric card ── */
const MetricCard = ({
  icon,
  value,
  suffix = "+",
  label,
  delay = 0,
}: AchievementItem & { delay?: number }) => {
  const count = useCountUp(value, 2000, true);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-10%" }}
      transition={{ duration: 0.8, ease: appleEase, delay }}
      style={{
        background: '#FFFFFF',
        borderRadius: '20px',
        border: '1px solid rgba(0,0,0,0.06)',
        boxShadow: '0 10px 30px rgba(0,0,0,0.05)',
        padding: '32px',
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        transition: 'transform 0.4s ease, box-shadow 0.4s ease',
        cursor: 'default',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-6px)';
        e.currentTarget.style.boxShadow = '0 20px 50px rgba(0,0,0,0.1)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        e.currentTarget.style.boxShadow = '0 10px 30px rgba(0,0,0,0.05)';
      }}
    >
      {/* Icon */}
      <div
        style={{
          width: '48px',
          height: '48px',
          borderRadius: '14px',
          background: 'rgba(254, 204, 0, 0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          marginBottom: '1.25rem',
          fontSize: '1.25rem',
        }}
      >
        {icon}
      </div>

      {/* Number */}
      <div
        style={{
          fontFamily: "'Bebas Neue', sans-serif",
          fontSize: '3.5rem',
          fontWeight: 400,
          color: '#1D1D1F',
          letterSpacing: '0.00rem',
          lineHeight: 1.1,
          marginBottom: '0.5rem',
        }}
      >
        {count.toLocaleString()}{suffix}
      </div>

      {/* Label */}
      <p
        style={{
          fontFamily: "'Poppins', sans-serif",
          fontSize: '0.9375rem',
          color: '#6E6E73',
          lineHeight: 1.6,
        }}
      >
        {label}
      </p>
    </motion.div>
  );
};

/* ── Category block (100vh Snap Section) ── */
const CategoryBlock = ({
  category,
  baseDelay,
}: {
  category: CategoryData;
  baseDelay: number;
}) => {
  return (
    <div
      className="category-block"
      style={{
        display: 'flex',
        gap: '60px',
        minHeight: '100vh',
        /* Snap & Sticky adjustments */
        scrollSnapAlign: 'start',
        scrollMarginTop: '120px', /* 120px (Header) */

        borderBottom: '1px solid rgba(0,0,0,0.04)',
        alignItems: 'flex-start', /* Align top for sticky nested behavior */
        paddingTop: '60px', /* Reduced padding to just provide spacing */
        paddingBottom: '100px',
      }}
    >
      {/* LEFT — 30% category info (Sticky Nested) */}
      <div
        className="category-left"
        style={{
          flex: '0 0 30%',
          maxWidth: '400px',
          /* Sticky positioning for inner heading */
          position: 'sticky',
          top: '120px', /* 120px (Header) */
          textAlign: 'left',
          alignSelf: 'flex-start',
        }}
      >
        <span style={{ fontSize: '2rem', display: 'block', marginBottom: '1rem' }}>
          {category.emoji}
        </span>
        <h3
          style={{
            fontFamily: "'Poppins', sans-serif",
            fontSize: '1.75rem',
            fontWeight: 600,
            color: '#1D1D1F',
            letterSpacing: '-0.01em',
            lineHeight: 1.3,
            marginBottom: '1rem',
          }}
        >
          {category.title}
        </h3>
        <p
          style={{
            fontFamily: "'Poppins', sans-serif",
            fontSize: '1rem',
            color: '#6E6E73',
            lineHeight: 1.7,
            maxWidth: '90%',
          }}
        >
          {category.description}
        </p>
      </div>

      {/* RIGHT — 70% cards grid */}
      <div className="category-right" style={{ flex: '1', paddingTop: '10px' }}>
        <div
          className="cards-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(2, 1fr)',
            gap: '24px',
          }}
        >
          {category.items.map((item, i) => (
            <MetricCard
              key={item.label}
              {...item}
              delay={i * 0.15}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

/* ── Main section ── */
const WhyChooseUs = () => {
  return (
    <section>
      {/* Sticky Header Wrapper */}
      <div style={{ position: 'relative' }}>
        {/* Sticky Main Header */}
        <div
          className="why-sticky-header"
          style={{
            position: 'sticky',
            top: 0, /* Stick to top (no nav) */
            zIndex: 40,
            background: '#FFFFFF',
            paddingTop: '30px',
            paddingBottom: '30px',
            boxShadow: '0 4px 20px rgba(0,0,0,0.04)',
            height: '120px', /* Explicit height for calculation */
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <div className="section-container" style={{ textAlign: 'center', position: 'relative', zIndex: 2, width: '100%' }}>
            <span
              style={{
                display: 'block',
                fontFamily: "'Poppins', sans-serif",
                fontSize: '0.75rem',
                fontWeight: 500,
                textTransform: 'uppercase',
                letterSpacing: '0.15em',
                color: '#6E6E73',
                marginBottom: '0.5rem',
              }}
            >
              Impact
            </span>
            <h2 className="heading-primary" style={{ marginBottom: '0' }}>
              Why Choose Us
            </h2>
            <div
              className="mx-auto"
              style={{
                width: '60px',
                height: '3px',
                background: '#1D1D1F',
                borderRadius: '2px',
                marginTop: '1rem'
              }}
            />
          </div>
          {/* Top Fade Gradient (Reduced height) */}
          <div
            style={{
              position: 'absolute',
              bottom: '-40px', /* Reduced overlap */
              left: 0,
              width: '100%',
              height: '40px', /* Reduced height */
              background: 'linear-gradient(to bottom, rgba(255,255,255,1) 0%, rgba(255,255,255,0) 100%)',
              pointerEvents: 'none',
              zIndex: 1,
            }}
          />
        </div>

        {/* Categories -- NO Snap Type Here, just a wrapper */}
        <div className="section-container">
          {categories.map((cat, idx) => (
            <CategoryBlock key={cat.title} category={cat} baseDelay={idx * 0.1} />
          ))}
        </div>
      </div>

      {/* ── Responsive styles ── */}
      <style>{`
        @media (min-width: 768px) and (max-width: 1023px) {
          .category-block {
            flex-direction: row !important;
            padding-top: 140px !important;
            min-height: auto !important; 
            scroll-snap-align: none !important;
          }
          .category-left {
            flex: 0 0 40% !important;
            max-width: 100% !important;
            position: static !important;
          }
          .category-right {
            flex: 1 !important;
          }
          .cards-grid {
            grid-template-columns: 1fr !important;
          }
        }
        @media (max-width: 767px) {
          .why-sticky-header {
            position: relative !important;
            box-shadow: none !important;
            padding-top: 60px !important;
            padding-bottom: 20px !important;
            background: transparent !important;
            box-shadow: none !important;
            height: auto !important;
            top: auto !important;
          }
          .category-block {
            flex-direction: column !important;
            gap: 32px !important;
            padding-top: 20px !important;
            padding-bottom: 60px !important;
            min-height: auto !important;
            scroll-snap-align: start !important;
            scroll-margin-top: 20px !important;
          }
          .category-left {
            flex: none !important;
            max-width: 100% !important;
            position: static !important; /* No sticky on mobile blocks */
          }
          .category-right {
            flex: none !important;
          }
          .cards-grid {
            grid-template-columns: 1fr !important;
            gap: 16px !important;
          }
        }
      `}</style>
    </section >
  );
};

export default WhyChooseUs;
