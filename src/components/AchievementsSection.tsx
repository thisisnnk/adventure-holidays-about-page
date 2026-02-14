import { useState, useEffect, useRef } from "react";

const stats = [
  { target: 25000, suffix: "+", description: "Travelers holding memories crafted by us" },
  { target: 1500, suffix: "+", description: "Journeys executed with institutional-grade precision" },
];

const useCountUp = (target: number, duration: number = 2000, startCounting: boolean = false) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!startCounting) return;

    let startTime: number | null = null;
    let animationFrame: number;

    const animate = (timestamp: number) => {
      if (!startTime) startTime = timestamp;
      const progress = Math.min((timestamp - startTime) / duration, 1);

      // Ease-out cubic for smooth deceleration
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.floor(eased * target));

      if (progress < 1) {
        animationFrame = requestAnimationFrame(animate);
      }
    };

    animationFrame = requestAnimationFrame(animate);

    return () => cancelAnimationFrame(animationFrame);
  }, [target, duration, startCounting]);

  return count;
};

const StatItem = ({ target, suffix, description, index }: { target: number; suffix: string; description: string; index: number }) => {
  const [isVisible, setIsVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (ref.current) {
      observer.observe(ref.current);
    }

    return () => observer.disconnect();
  }, []);

  const count = useCountUp(target, 2500, isVisible);

  return (
    <div ref={ref} className="border-l-2 border-gold/60 pl-8">
      <p className="text-gold font-normal text-[6rem] md:text-[8rem] lg:text-[9rem] font-bebas mb-3 leading-none">
        {count.toLocaleString()}{suffix}
      </p>
      <p className="text-foreground text-lg md:text-xl lg:text-2xl font-poppins font-light leading-relaxed">
        {description}
      </p>
    </div>
  );
};

const AchievementsSection = () => {
  return (
    <section className="bg-background py-2 md:py-4">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 md:gap-16 max-w-6xl mx-auto">
          {stats.map((stat, i) => (
            <StatItem key={i} index={i} target={stat.target} suffix={stat.suffix} description={stat.description} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default AchievementsSection;
