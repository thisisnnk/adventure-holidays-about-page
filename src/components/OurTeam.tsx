import { motion } from "framer-motion";
import { HelpCircle } from "lucide-react";

const appleEase = [0.22, 1, 0.36, 1] as const;

interface TeamMember {
  name: string;
  role: string;
}

const allMembers: TeamMember[] = [
  { name: "Kishore", role: "Founder & Managing Director" },
  { name: "Naveen", role: "Co-Founder" },
  { name: "Karthik Kumar", role: "Co-Founder" },
  { name: "Vinith Krishnan", role: "Co-Founder" },
  { name: "Vimal", role: "Administrator" },
  { name: "Niranjan", role: "Head of Executions" },
  { name: "Priyavarshini", role: "Head of Sales & Operations" },
  { name: "NNK", role: "Head of Design & Marketing" },
  { name: "Rifaiyin", role: "Relational Manager" },
  { name: "Revathi", role: "Team, Sales & Execution" },
];

/* Soft, desaturated Apple-palette gradients */
const avatarColors = [
  "linear-gradient(135deg, #A2845E 0%, #C8A97E 100%)",
  "linear-gradient(135deg, #5E8A6E 0%, #88B89A 100%)",
  "linear-gradient(135deg, #5E7EA2 0%, #88A8C8 100%)",
  "linear-gradient(135deg, #A25E6E 0%, #C888A0 100%)",
  "linear-gradient(135deg, #7E5EA2 0%, #A888C8 100%)",
  "linear-gradient(135deg, #6E8A5E 0%, #98B888 100%)",
  "linear-gradient(135deg, #5E9EA2 0%, #88C0C8 100%)",
  "linear-gradient(135deg, #A28A5E 0%, #C8B888 100%)",
  "linear-gradient(135deg, #A2605E 0%, #C89088 100%)",
  "linear-gradient(135deg, #5E6EA2 0%, #8898C8 100%)",
  "linear-gradient(135deg, #5EA28A 0%, #88C8B0 100%)",
  "linear-gradient(135deg, #905EA2 0%, #B888C8 100%)",
  "linear-gradient(135deg, #A2785E 0%, #C8A088 100%)",
];

const MemberCard = ({ name, role, index }: TeamMember & { index: number }) => {
  const gradient = avatarColors[index % avatarColors.length];
  const initials = name.split(" ").map(n => n[0]).join("").slice(0, 2);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, ease: 'easeOut', delay: index * 0.05 }}
      className="flex flex-col items-center text-center group"
    >
      <div
        className="flex items-center justify-center transition-transform duration-300"
        style={{
          width: '140px',
          height: '140px',
          borderRadius: '50%',
          background: gradient,
          boxShadow: '0 8px 24px rgba(0,0,0,0.05)',
          marginBottom: '1.25rem',
          cursor: 'default',
        }}
        onMouseEnter={(e) => { e.currentTarget.style.transform = 'scale(1.05)'; }}
        onMouseLeave={(e) => { e.currentTarget.style.transform = 'scale(1)'; }}
      >
        <span
          className="font-body"
          style={{ fontSize: '1.75rem', fontWeight: 600, color: '#fff' }}
        >
          {initials}
        </span>
      </div>
      <h4
        className="font-heading"
        style={{ fontSize: '1.125rem', fontWeight: 600, color: '#1D1D1F' }}
      >
        {name}
      </h4>
      <p style={{ fontSize: '0.875rem', color: '#6E6E73', marginTop: '0.25rem' }}>
        {role}
      </p>
    </motion.div>
  );
};

const OurTeam = () => {
  return (
    <section style={{ paddingTop: '120px', paddingBottom: '120px' }}>
      <div className="section-container">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: appleEase }}
          className="text-center"
          style={{ marginBottom: '5rem' }}
        >
          <h2 className="heading-primary" style={{ marginBottom: '1rem' }}>Our Team</h2>
          <div
            className="mx-auto"
            style={{
              width: '60px',
              height: '3px',
              background: '#1D1D1F',
              borderRadius: '2px',
            }}
          />
        </motion.div>

        {/* Unified 5-Column Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-y-[60px] gap-x-[40px] max-w-[1400px] mx-auto justify-items-center items-start"
          style={{ marginBottom: '4rem' }}
        >
          {allMembers.map((member, idx) => (
            <MemberCard
              key={member.name}
              {...member}
              index={idx}
            />
          ))}
        </div>

        {/* Join Us Card (Centered below grid) */}
        <div className="divider-accent" style={{ marginBottom: '4rem', opacity: 0.3 }} />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, ease: appleEase }}
          className="flex flex-col items-center text-center mx-auto"
          style={{ maxWidth: '300px' }}
        >
          <div
            className="flex items-center justify-center transition-all duration-400 cursor-pointer"
            style={{
              width: '140px',
              height: '140px',
              borderRadius: '50%',
              background: '#F5F5F7',
              border: '2px dashed rgba(254, 204, 0, 0.4)',
              marginBottom: '1rem',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = 'scale(1.05)';
              e.currentTarget.style.boxShadow = '0 0 30px rgba(254, 204, 0, 0.2)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = 'scale(1)';
              e.currentTarget.style.boxShadow = 'none';
            }}
          >
            <HelpCircle style={{ width: '2.5rem', height: '2.5rem', color: '#FECC00' }} />
          </div>
          <h4
            className="font-heading"
            style={{ fontSize: '1.125rem', fontWeight: 600, color: '#1D1D1F' }}
          >
            Like to Join Us?
          </h4>
          <a
            href="#"
            className="relative font-body"
            style={{
              fontSize: '0.875rem',
              fontWeight: 500,
              color: '#FECC00',
              marginTop: '0.5rem',
              textDecoration: 'none',
              transition: 'color 0.3s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.color = '#D4A900';
              e.currentTarget.style.textDecoration = 'underline';
              e.currentTarget.style.textUnderlineOffset = '4px';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.color = '#FECC00';
              e.currentTarget.style.textDecoration = 'none';
            }}
          >
            Click Here
          </a>
        </motion.div>
      </div>
    </section>
  );
};

export default OurTeam;
