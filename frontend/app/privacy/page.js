import Link from "next/link";
import styles from "./privacy.module.css";

export const metadata = {
  title: "Privacy Policy | Wankhede Optical",
  description: "Learn how Wankhede Optical collects, uses, and safeguards your personal information, contact messages, appointments, and prescription details.",
};

export default function PrivacyPolicyPage() {
  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Privacy Policy</h1>
        <p className={styles.lastUpdated}>Last Updated: June 2026</p>
      </header>

      <section className={styles.contentSection}>
        <p>
          At Wankhede Optical, we value your trust and are committed to protecting your privacy. This Privacy Policy describes how we collect, use, store, and process your personal information when you use our website, book appointments, or send us optical catalog inquiries.
        </p>

        <h2>1. Information We Collect</h2>
        <p>
          We only collect personal information that is necessary to provide our services and facilitate your inquiries. This includes:
        </p>
        <ul>
          <li><strong>Contact Information:</strong> Name, phone number, and email address provided through our contact forms or booking portals.</li>
          <li><strong>Optical Prescriptions:</strong> Eye test measurements, sphere (SPH), cylinder (CYL), axis, pupillary distance (PD) values, and uploaded prescription slips or images.</li>
          <li><strong>Appointment Details:</strong> Preferred dates and times slots for free computer eye test appointments.</li>
          <li><strong>Inquiry Records:</strong> Product codes and colors you inquire about when launching our WhatsApp customer service.</li>
        </ul>

        <h2>2. How We Use Your Information</h2>
        <p>
          We use the information we collect to run our showroom diagnostics and digital catalog:
        </p>
        <ul>
          <li>To schedule and confirm your free weekend eye test appointments.</li>
          <li>To pre-fill and format custom prescription inquiry messages sent to our WhatsApp Business chat.</li>
          <li>To answer customer queries submitted through our contact forms.</li>
          <li>To analyze popular lens styles and frame shapes to maintain local showroom inventory in Arvi.</li>
        </ul>

        <h2>3. Data Security & Storage</h2>
        <p>
          Your information is stored securely on protected database servers. Because we operate as a local product catalog (not an e-commerce shop), we do not ask for, process, or store credit cards or other sensitive online payment details. All prescription logs are protected against unauthorized access.
        </p>

        <h2>4. Sharing of Information</h2>
        <p>
          We respect your private details. Wankhede Optical does not sell, rent, trade, or distribute your personal information or contact logs to any third-party marketing services or advertising firms. Your data is used exclusively to facilitate customer support and showroom care.
        </p>

        <h2>5. Your Rights</h2>
        <p>
          You have the right to request access to the personal data we store, request edits to incorrect values, or ask that we permanently delete your contact messages or eye test appointment records from our database.
        </p>

        <div className={styles.contactBox}>
          <h3>Contact Privacy Support</h3>
          <p>If you have any questions or concern regarding this policy or wish to delete your stored appointment entries, please reach out to us:</p>
          <p><strong>Showroom Address:</strong> Shivaji Chowk, Gaurakshan Complex, Arvi 442201</p>
          <p><strong>Phone:</strong> +91 94229 06969</p>
          <p><strong>WhatsApp Support:</strong> <a href="https://wa.me/919422906969" target="_blank" rel="noopener noreferrer">Message Showroom</a></p>
        </div>
      </section>
    </div>
  );
}
