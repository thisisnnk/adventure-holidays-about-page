import AboutUs from "@/components/AboutUs";
import CEONote from "@/components/CEONote";
import WhyChooseUs from "@/components/WhyChooseUs";
import OurTeam from "@/components/OurTeam";

const Index = () => {
  return (
    <main className="scroll-container" style={{ background: '#FFFFFF' }}>


      {/* ── Sections ── */}
      <div id="about" className="scroll-section">
        <AboutUs />
      </div>
      <div id="mission" className="scroll-section">
        <CEONote />
      </div>
      <div id="achievements">
        <WhyChooseUs />
      </div>
      <div id="team" className="scroll-section">
        <OurTeam />
      </div>

      {/* ── Footer ── */}
      <footer className="scroll-section" style={{ background: '#F5F5F7', height: 'auto', minHeight: 'auto' }}>
        <div className="section-container text-center" style={{ paddingTop: '40px', paddingBottom: '40px' }}>
          <div
            className="mx-auto mb-6"
            style={{ width: '40px', height: '1px', background: '#FECC00', opacity: 0.5 }}
          />
          <p
            className="font-heading text-lg mb-1"
            style={{ color: '#1D1D1F', fontWeight: 600, letterSpacing: '-0.02em' }}
          >
            Adventure Holidays
          </p>
          <p className="text-sm" style={{ color: '#86868B' }}>
            © {new Date().getFullYear()} Adventure Holidays. All rights reserved.
          </p>
        </div>
      </footer>
    </main>
  );
};

export default Index;
