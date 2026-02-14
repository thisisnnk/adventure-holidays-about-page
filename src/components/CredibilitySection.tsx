import LogoMarquee from "./LogoMarquee";

const CredibilitySection = () => {
  return (
    <section className="bg-background py-16 md:py-24">
      <div className="container mx-auto px-4 text-center mb-6">
        <h2 className="font-poppins text-xl md:text-2xl lg:text-3xl font-medium text-foreground">
          where our <span className="vijaya-font uppercase font-bold text-4xl md:text-5xl lg:text-6xl text-[#fecc00]">credibility</span> is earned
        </h2>
      </div>
      <LogoMarquee />
    </section>
  );
};

export default CredibilitySection;
