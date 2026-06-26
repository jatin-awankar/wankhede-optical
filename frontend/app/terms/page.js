import Link from "next/link";
import styles from "./terms.module.css";

export const metadata = {
  title: "Terms & Conditions | Wankhede Optical",
  description: "Read the Terms and Conditions of using Wankhede Optical's product catalog, appointment bookings, and WhatsApp showroom services.",
};

export default function TermsAndConditionsPage() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Terms & Conditions</h1>
        <p className={styles.lastUpdated}>Last Updated: June 2026</p>
      </header>

      <section className={styles.contentSection}>
        <p>
          Welcome to the Wankhede Optical website. By accessing or using our catalog service, booking eye tests, or submitting inquiries, you agree to comply with and be bound by the following Terms and Conditions of service.
        </p>

        <h2>1. Product Catalog & Estimation</h2>
        <p>
          Wankhede Optical operates as a digital showcase and inquiry platform, not an direct transaction e-commerce shop:
        </p>
        <ul>
          <li>All prices displayed are in Indian Rupees (₹) and are estimates for reference purposes only. In-store modifications, lens customized additions, or diagnostic coatings may adjust final prices.</li>
          <li>We make every effort to display product dimensions and colors accurately. However, the actual color you see depends on your monitor, and we cannot guarantee that your monitor&apos;s display of any color will be exactly identical.</li>
          <li>Sending a WhatsApp query does not reserve, hold, or complete a purchase of a frame. Inventory availability must be confirmed by our showroom staff.</li>
        </ul>

        <h2>2. Free Eye Testing Appointments</h2>
        <p>
          We offer free computer eye checkup services under the following booking guidelines:
        </p>
        <ul>
          <li>Free appointments are only conducted on <strong>Saturdays and Sundays</strong> during showroom hours.</li>
          <li>Online bookings via our booking portal are requests and are subject to availability. Walk-in appointments are also welcome, but online bookings receive priority.</li>
          <li>Our computerized checkups are standard vision assessments. They do not substitute for comprehensive medical ophthalmic exams.</li>
        </ul>

        <h2>3. Virtual Try-On Room</h2>
        <p>
          The Virtual Try-On tool is a digital simulation utility intended to give you a general idea of how frame styles look on your face:
        </p>
        <ul>
          <li>Uploaded face images are processed client-side inside your browser canvas. No image file is uploaded or saved on our servers.</li>
          <li>Webcam feeds require explicit browser permissions and are streamed purely local.</li>
          <li>Try-on dimensions and fits are approximations and may differ from physical wear sizing.</li>
        </ul>

        <h2>4. User Reviews Guidelines</h2>
        <p>
          By posting customer reviews and comments, you agree that your comments will be constructive, truthful, and free of inappropriate language. We reserve the right to moderate, hide, or remove reviews that violate these standards or appear spammy.
        </p>

        <h2>5. Limitation of Liability</h2>
        <p>
          Wankhede Optical and its staff shall not be liable for any indirect or consequential damages arising from the use of this website, the information displayed in our blog articles, or diagnostic delays in free weekend appointments.
        </p>

        <h2>6. Governing Law</h2>
        <p>
          These Terms and Conditions are governed by and construed in accordance with the laws of India. Any disputes arising in connection with these terms shall be subject to the exclusive jurisdiction of the courts in Wardha District, Maharashtra.
        </p>

        <div className={styles.contactBox}>
          <h3>Questions About Our Terms?</h3>
          <p>If you have any questions, clarifications, or would like to report an issue with the catalog descriptions, please visit or call us:</p>
          <p><strong>Store Location:</strong> Shivaji Chowk, Gaurakshan Complex, Arvi 442201</p>
          <p><strong>Phone:</strong> +91 94229 06969</p>
          <p><strong>Direct Link:</strong> <Link href="/contact">Go to Contact Us</Link></p>
        </div>
      </section>
    </div>
  );
}
