const companies = [
  { name: "Airbnb", domain: "airbnb.com" },
  { name: "TripAdvisor", domain: "tripadvisor.com" },
  { name: "Expedia", domain: "expedia.com" },
  { name: "Booking.com", domain: "booking.com" },
  { name: "National Geographic", domain: "nationalgeographic.com" },
  { name: "Lonely Planet", domain: "lonelyplanet.com" },
  { name: "Skyscanner", domain: "skyscanner.net" },
  { name: "Kayak", domain: "kayak.com" },
  { name: "Agoda", domain: "agoda.com" },
  { name: "Trivago", domain: "trivago.com" },
  { name: "MakeMyTrip", domain: "makemytrip.com" },
  { name: "Travelocity", domain: "travelocity.com" },
  { name: "Orbitz", domain: "orbitz.com" },
  { name: "Viator", domain: "viator.com" },
  { name: "GetYourGuide", domain: "getyourguide.com" },
  { name: "Klook", domain: "klook.com" },
  { name: "Hotels.com", domain: "hotels.com" },
  { name: "Priceline", domain: "priceline.com" },
  { name: "Hostelworld", domain: "hostelworld.com" },
  { name: "Google Travel", domain: "google.com" },
];

const LogoItem = ({ name, domain }: { name: string; domain: string }) => (
  <div className="flex items-center justify-center px-8 md:px-12 shrink-0 h-24 w-48 md:w-60 relative group">
    <img
      src={`https://logo.clearbit.com/${domain}`}
      alt={`${name} logo`}
      className="h-14 md:h-16 w-auto object-contain transition-all duration-300 pointer-events-none"
      loading="lazy"
      onError={(e) => {
        const target = e.currentTarget;
        if (target.src.includes("clearbit")) {
          // Try Google Favicon (high res) as fallback
          target.src = `https://t1.gstatic.com/faviconV2?client=SOCIAL&type=FAVICON&fallback_opts=TYPE,SIZE,URL&url=https://${domain}&size=128`;
        } else {
          // If both fail, hide image and show text
          target.style.display = "none";
          const fallback = target.nextElementSibling as HTMLElement;
          if (fallback) {
            fallback.style.display = "flex";
            fallback.classList.remove("hidden");
          }
        }
      }}
    />
    <span
      className="hidden text-muted-foreground/50 font-semibold text-lg tracking-wide whitespace-nowrap select-none"
    >
      {name}
    </span>
  </div>
);

const LogoMarquee = () => {
  return (
    <div className="overflow-hidden w-full py-8 bg-background">
      <div className="flex w-max animate-marquee">
        {companies.map((c, i) => (
          <LogoItem key={`a-${i}`} name={c.name} domain={c.domain} />
        ))}
        {companies.map((c, i) => (
          <LogoItem key={`b-${i}`} name={c.name} domain={c.domain} />
        ))}
      </div>
    </div>
  );
};

export default LogoMarquee;

