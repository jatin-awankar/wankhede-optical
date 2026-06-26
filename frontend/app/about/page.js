import Link from "next/link";
import styles from "./about.module.css";

export const metadata = {
  title: "About Us | Wankhede Optical",
  description: "Learn more about Wankhede Optical, Arvi's trusted optical partner since 1995. Read about our heritage, core values, timeline, and expert optometrists.",
};

const VALUES = [
  {
    icon: "👁️",
    title: "Precision Clarity",
    desc: "We utilize computerized vision diagnostic testing labs to guarantee perfectly aligned prescription fittings for zero-strain long wear."
  },
  {
    icon: "🤝",
    title: "Heritage & Trust",
    desc: "Proudly serving the Arvi community since 1995 from Shivaji Chowk, building relationships that span generations of families."
  },
  {
    icon: "💎",
    title: "Premium Materials",
    desc: "Our frames are crafted from premium bio-acetates, surgical stainless steel, and impact-resistant lightweight TR90 alloys."
  },
  {
    icon: "❤️",
    title: "Community Care",
    desc: "We prioritize local eye health by providing entirely free diagnostic eye checkups every Saturday and Sunday in-store."
  }
];

const TIMELINE = [
  {
    year: "1995",
    title: "Humble Beginnings",
    desc: "Founded by Mr. Ramesh Wankhede in Shivaji Chowk, Arvi. Operating as a small local optician shop with a primary focus on hand-cut lenses and frames."
  },
  {
    year: "2005",
    title: "Lab Modernization",
    desc: "Introduced advanced semi-automatic glass finishing machinery and computerized prescription testing equipment, significantly improving fitting accuracy."
  },
  {
    year: "2012",
    title: "Showroom Expansion",
    desc: "Expanded the physical showroom in Gaurakshan Complex, bringing international sunglasses collections and premium progressive lens technologies to Arvi."
  },
  {
    year: "2020",
    title: "Digital Defense Era",
    desc: "Launched a dedicated collection of blue-light screen defense glasses to combat dry eyes and visual strain caused by increased screen hours."
  },
  {
    year: "2026",
    title: "Connected Care Launch",
    desc: "Implemented automated weekend appointment bookings and catalog inquiry setups, allowing customers to easily explore styles offline."
  }
];

const TEAM = [
  {
    initials: "RW",
    name: "Mr. Ramesh Wankhede",
    role: "Founder & Senior Optometrist",
    bio: "With over 30 years of clinical experience, Mr. Ramesh oversees lens alignment fitting standards and continues to guide eyewear selection."
  },
  {
    initials: "SW",
    name: "Dr. Snehal Wankhede",
    role: "Consulting Optometrist (M.Optom)",
    bio: "Dr. Snehal specialized in advanced contact lenses, dry eyes diagnostics, and coordinates the Saturday/Sunday free eye testing clinic."
  }
];

export default function AboutPage() {
  return (
    <div className={styles.container}>
      {/* Hero */}
      <section className={styles.hero}>
        <h1 className={styles.title}>Our Story</h1>
        <p className={styles.subtitle}>
          Clarity you can trust. Serving Arvi with premium eyewear and expert diagnostics since 1995.
        </p>
      </section>

      {/* Brand Story */}
      <section className={styles.storySection}>
        <div className={styles.storyContent}>
          <h2>Over 30 Years of Visual Excellence</h2>
          <p>
            Wankhede Optical was established with a singular, clear objective: to bring high-quality, 
            precision-fitted eyewear to the residents of Arvi. What began as a humble local workshop has 
            evolved into Shivaji Chowk&apos;s premier destination for custom optical prescriptions.
          </p>
          <div className={styles.storyHighlight}>
            &ldquo;We believe that premium eye care should never be a luxury. Correcting your vision enhances your connection to the world around you.&rdquo;
          </div>
          <p>
            We don&apos;t just sell frames; we provide personalized consults to match frame weights, shapes, and lens specifications 
            to your specific daily life. Whether you need heavy duty blue-light blocking computer glasses or ultra-lightweight titanium 
            alloy structures, our family business welcomes yours.
          </p>
        </div>
        <div className={styles.storyVisual}>
          <div className={styles.yearBadge}>1995</div>
          <div className={styles.yearLabel}>Established in Arvi</div>
          <div className={styles.trustStat}>
            <div className={styles.statValue}>15,000+</div>
            <div className={styles.statLabel}>Happy Eyes Directed</div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className={styles.valuesSection}>
        <div className={styles.sectionHeader}>
          <h2>What Guides Us</h2>
          <p>Our commitment to heritage, precision, and the Arvi community.</p>
        </div>
        <div className={styles.valuesGrid}>
          {VALUES.map((val) => (
            <div key={val.title} className={styles.valueCard}>
              <span className={styles.valueIcon}>{val.icon}</span>
              <h3 className={styles.valueTitle}>{val.title}</h3>
              <p className={styles.valueDesc}>{val.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Timeline */}
      <section className={styles.timelineSection}>
        <div className={styles.sectionHeader}>
          <h2>Our Timeline</h2>
          <p>A history of growth, technology adaptation, and heritage trust.</p>
        </div>
        <div className={styles.timeline}>
          {TIMELINE.map((item) => (
            <div key={item.year} className={styles.timelineItem}>
              <span className={styles.timelineMarker}></span>
              <div className={styles.timelineContent}>
                <div className={styles.timelineYear}>{item.year}</div>
                <h3 className={styles.timelineTitle}>{item.title}</h3>
                <p className={styles.timelineDesc}>{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Team */}
      <section className={styles.teamSection}>
        <div className={styles.sectionHeader}>
          <h2>Our Optometrists</h2>
          <p>Qualified vision specialists dedicated to your eye health.</p>
        </div>
        <div className={styles.teamGrid}>
          {TEAM.map((member) => (
            <div key={member.name} className={styles.teamCard}>
              <div className={styles.avatarWrapper}>
                <div className={styles.avatarCircle}>{member.initials}</div>
              </div>
              <div className={styles.teamInfo}>
                <h3 className={styles.teamName}>{member.name}</h3>
                <div className={styles.teamRole}>{member.role}</div>
                <p className={styles.teamBio}>{member.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
