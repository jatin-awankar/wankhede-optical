import Link from "next/link";
import styles from "./blog-post.module.css";

const fallbackPosts = [
  {
    title: "How Often Should You Get Your Eyes Checked?",
    summary: "Regular eye exams are crucial for maintaining good vision. Learn the recommended schedule for different age groups.",
    content: "<p>Regular eye examinations are a vital part of preventative health care. Many eye and vision problems have no obvious signs or symptoms, so you might not know a problem exists until it has progressed.</p><h4>Children (Under 18)</h4><p>Children should have their first comprehensive eye exam at 6 months of age, followed by another at age 3, and right before entering first grade. During school years, examinations every 2 years are recommended to ensure visual development doesn't interfere with learning progress.</p><h4>Adults (18 to 60)</h4><p>Healthy adults with no vision symptoms should have their eyes checked at least every 2 years. If you wear contact lenses or glasses, or have conditions like diabetes or high blood pressure, annual exams are strongly recommended.</p><h4>Seniors (Over 60)</h4><p>As we age, the risk of developing sight-threatening conditions like cataracts, glaucoma, and macular degeneration increases. Seniors should undergo comprehensive eye testing every year to safeguard visual health.</p><blockquote>Remember: Free diagnostic eye checkups are available every Saturday and Sunday at Wankhede Optical. Shivaji Chowk, Arvi showroom.</blockquote>",
    category: "Eye Health",
    readTime: "4 min read",
    slug: "how-often-eye-check",
    date: "June 24, 2026",
    image: "/images/blog/blog1.jpg"
  },
  {
    title: "Choosing the Right Frame for Your Face Shape",
    summary: "Round, oval, square, or heart — discover which frame shapes complement your unique facial features.",
    content: "<p>Finding the perfect eyeglasses is about balance. The general rule is to choose a frame shape that is opposite to your face shape.</p><h4>Round Face</h4><p>Look for rectangular, square, or geometric frames that add angles and structure to soften round features.</p><h4>Square Face</h4><p>Opt for round, oval, or cat-eye frames to soften strong jawlines and bring a harmonious balance to your face.</p><h4>Heart-Shaped Face</h4><p>Frames that are wider at the bottom (like wayfarers or aviators) or light wire frames work beautifully to draw attention downward.</p><h4>Oval Face</h4><p>Oval faces are highly versatile. Most frame shapes fit perfectly, but oversized rectangular or geometric frames offer an exceptionally modern, high-fashion statement.</p>",
    category: "Style Guide",
    readTime: "5 min read",
    slug: "right-frame-face-shape",
    date: "June 18, 2026",
    image: "/images/blog/blog2.jpg"
  },
  {
    title: "Blue Light Glasses: Do You Really Need Them?",
    summary: "With increased screen time, blue light protection has become essential. Here's what you need to know.",
    content: "<p>With digital screens becoming a permanent fixture of our daily lives, blue light glasses have surged in popularity. But how do they work?</p><h4>What is Blue Light?</h4><p>High Energy Visible (HEV) blue light is emitted by computer screens, tablets, smartphones, and fluorescent lighting. Long exposure can cause retinal strain and interfere with melatonin production, disrupting sleep cycles.</p><h4>How Blue Light Lenses Help</h4><p>These specialized lenses feature advanced anti-reflective coatings that block or filter out HEV wavelengths. Users report significant reductions in screen-induced headaches, blurred vision, and dry eyes, along with noticeably improved sleep quality.</p><h4>Recommendation</h4><p>If you spend more than 4 hours a day looking at screens, blue-filter lenses are a highly recommended shield for your visual comfort and sleep hygiene.</p>",
    category: "Lens Technology",
    readTime: "3 min read",
    slug: "blue-light-glasses-guide",
    date: "June 10, 2026",
    image: "/images/blog/blog3.jpg"
  }
];

async function getBlogPost(slug) {
  try {
    const apiHost = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
    const res = await fetch(`${apiHost}/blog/${slug}`, { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      if (data) return data;
    }
  } catch (err) {
    console.warn(`⚠️ Failed to fetch blog post "${slug}" from server. Using local fallback.`, err.message);
  }
  return fallbackPosts.find((p) => p.slug === slug);
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const post = await getBlogPost(slug);
  if (!post) {
    return {
      title: "Article Not Found | Wankhede Optical",
    };
  }
  return {
    title: `${post.title} | Wankhede Optical Blog`,
    description: post.summary,
  };
}

export default async function BlogPostDetailPage({ params }) {
  const { slug } = await params;
  const post = await getBlogPost(slug);

  if (!post) {
    return (
      <div className={styles.errorContainer}>
        <h1 className={styles.errorTitle}>Article Not Found</h1>
        <p className={styles.errorText}>
          The blog article you are looking for does not exist or has been removed.
        </p>
        <Link href="/blog" className={styles.backLink}>
          ← Back to Blog
        </Link>
      </div>
    );
  }

  // Pre-fill WhatsApp share message
  const getWhatsAppShareUrl = () => {
    const origin = typeof window !== "undefined" ? window.location.origin : "http://localhost:3000";
    const shareMessage = `Check out this interesting eye care guide from Wankhede Optical: "${post.title}" - Read here: ${origin}/blog/${post.slug}`;
    return `https://wa.me/?text=${encodeURIComponent(shareMessage)}`;
  };

  return (
    <article className={styles.container}>
      {/* Back link */}
      <Link href="/blog" className={styles.backLink}>
        ← Back to Blog
      </Link>

      {/* Header */}
      <header className={styles.postHeader}>
        <span className={styles.category}>{post.category}</span>
        <h1 className={styles.title}>{post.title}</h1>
        <div className={styles.meta}>
          <div className={styles.metaItem}>
            <span>🕒</span>
            <span>{post.readTime}</span>
          </div>
          <div className={styles.metaItem}>
            <span>📅</span>
            <span>{post.date}</span>
          </div>
        </div>
      </header>

      {/* Article Body */}
      <div 
        className={styles.postBody}
        dangerouslySetInnerHTML={{ __html: post.content }}
      />

      {/* Share Section */}
      <div className={styles.shareBlock}>
        <h4 className={styles.shareTitle}>Share this article on WhatsApp:</h4>
        <a 
          href={getWhatsAppShareUrl()}
          target="_blank"
          rel="noopener noreferrer"
          className={styles.shareBtn}
        >
          <svg viewBox="0 0 24 24">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          Share on WhatsApp
        </a>
      </div>

      {/* Author Card */}
      <footer className={styles.authorCard}>
        <div className={styles.authorAvatar}>WO</div>
        <div className={styles.authorInfo}>
          <div className={styles.authorRole}>Written by</div>
          <h3>Wankhede Optical Editorial Team</h3>
          <p className={styles.authorBio}>
            Providing certified optical guidelines, frame style advisories, and clinical eye health 
            information directly from our Shivaji Chowk, Arvi diagnostics complex.
          </p>
        </div>
      </footer>
    </article>
  );
}
