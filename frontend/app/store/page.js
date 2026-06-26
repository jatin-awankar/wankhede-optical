import styles from "./store.module.css";

export const metadata = {
  title: "Store Locator & Hours | Wankhede Optical",
  description: "Find Wankhede Optical at Gaurakshan Complex, Shivaji Chowk, Arvi. View operating hours, weekend eye test slots, and get driving directions on Google Maps.",
};

export default function StoreLocatorPage() {
  // Google Maps embed URL pointing to Shivaji Chowk, Arvi, Maharashtra 442201
  const mapEmbedUrl = "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3725.1328406560946!2d78.22919927604473!3d20.987309989201416!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bd407519bf749df%3A0xe54fb7a28e833b3e!2sShivaji%20Chowk%2C%20Arvi%2C%20Maharashtra%20442201!5e0!3m2!1sen!2sin!4v1719245100000!5m2!1sen!2sin";
  
  // Direct Google Maps navigation URL
  const directionsUrl = "https://maps.app.goo.gl/uP4G7q9xKzS4Npef9"; // Gaurakshan Complex Shivaji Chowk Arvi search link

  return (
    <div className={styles.container}>
      {/* Header */}
      <section className={styles.header}>
        <h1 className={styles.title}>Visit Our Store</h1>
        <p className={styles.subtitle}>
          Stop by our Arvi complex showroom to browse our latest frame styles and consult with our optometrists.
        </p>
      </section>

      {/* Map Layout */}
      <div className={styles.layout}>
        {/* Left: Map */}
        <div className={styles.mapWrapper}>
          <iframe
            title="Wankhede Optical Arvi Location Map"
            src={mapEmbedUrl}
            className={styles.mapFrame}
            allowFullScreen=""
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>

        {/* Right: Sidebar */}
        <div className={styles.sidebar}>
          <div className={styles.sidebarTop}>
            <div>
              <p className={styles.tagline}>Shivaji Chowk Showroom</p>
              <h2>Wankhede Optical</h2>
            </div>

            <div className={styles.infoList}>
              <div className={styles.infoItem}>
                <span className={styles.infoIcon}>📍</span>
                <div className={styles.infoText}>
                  <h4>Store Address</h4>
                  <p>
                    Shivaji Chowk, Gaurakshan Complex,<br />
                    Arvi, District Wardha,<br />
                    Maharashtra - 442201
                  </p>
                </div>
              </div>

              <div className={styles.infoItem}>
                <span className={styles.infoIcon}>🕒</span>
                <div className={styles.infoText}>
                  <h4>Showroom Hours</h4>
                  <p>
                    Monday – Saturday: 10:00 AM – 8:00 PM<br />
                    Sunday: 10:00 AM – 4:00 PM
                  </p>
                </div>
              </div>

              <div className={styles.infoItem}>
                <span className={styles.infoIcon}>👁️</span>
                <div className={styles.infoText}>
                  <h4>Optician & Eye Testing</h4>
                  <p>
                    Certified computer eye exam diagnostics.<br />
                    <strong>Saturdays & Sundays only.</strong>
                  </p>
                </div>
              </div>

              <div className={styles.infoItem}>
                <span className={styles.infoIcon}>📞</span>
                <div className={styles.infoText}>
                  <h4>Call Us</h4>
                  <p>+91 94229 06969</p>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.sidebarBottom}>
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.actionBtn} ${styles.btnPrimary}`}
            >
              Get Driving Directions
            </a>

            <a
              href="/contact"
              className={`${styles.actionBtn} ${styles.btnOutline}`}
            >
              Book Weekend Eye Test
            </a>

            <a
              href="https://wa.me/919422906969?text=Hi%20Wankhede%20Optical,%20I'm%20navigating%20to%20your%20store%20and%20had%20a%20question..."
              target="_blank"
              rel="noopener noreferrer"
              className={`${styles.actionBtn} ${styles.btnWhatsapp}`}
            >
              <svg viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>
              Chat with Showroom
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
