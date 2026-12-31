
import Link from "next/link";
import {MapPin} from "lucide-react";
import { FaFacebook, FaInstagram, FaYoutube, FaArrowUp, FaPhone, FaWhatsapp } from "react-icons/fa";
import { SITE_CONFIG } from "@/lib/constants";
import Image from "next/image";

export default function SiteFooter() {
  const socialLinks = [
    { label: "Facebook", href: SITE_CONFIG.social.facebook, icon: FaFacebook },
    { label: "Instagram", href: SITE_CONFIG.social.instagram, icon: FaInstagram },
    { label: "YouTube", href: SITE_CONFIG.social.youtube, icon: FaYoutube },
  ];
// .filter((item) => item.href)
  const whatsappLink = `https://wa.me/${SITE_CONFIG.contact.whatsapp}?text=${encodeURIComponent(
    "Hello PAL-DUNAMIS Driving School. I would like to make an enquiry."
  )}`;

  return (
    <footer className="site-footer">
      <div className="footer-container">

        <div className="footer-main">

          <div className="footer-brand-column">
            <Link href="/" className="footer-brand">
              <Image src={"/logo/pal-logo1.png"} width={100} height={100} className="" alt="brand logo" />
                         <small>DRIVING SCHOOL</small>
            </Link>

            <p className="footer-description">
              Building confident, responsible and safety-conscious
              drivers through quality driving education and
              practical training in Abuja.
            </p>

            <div className="footer-socials">
              {socialLinks.map((social) => {
                const Icon = social.icon;

                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                  >
                    <Icon size={20} />

                  </a>
                );
              })}
            </div>
          </div>

          <div className="footer-column">
            <h3>Quick Links</h3>

            {SITE_CONFIG.navigation.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </div>

          <div className="footer-column footer-contact">
            <h3>Get In Touch</h3>

            <p>
              <MapPin size={17} />
              {SITE_CONFIG.location.address}
            </p>

            <a href={`tel:${SITE_CONFIG.contact.phone.replace(/\s/g, "")}`}>
              <FaPhone size={17} />
              {SITE_CONFIG.contact.phone}
            </a>

            <a href={whatsappLink} target="_blank" rel="noopener noreferrer">
              <FaWhatsapp size={17} />
              Chat with us on WhatsApp
            </a>
          </div>

          <div className="footer-column footer-cta-column">
            <h3>Ready to Drive?</h3>

            <p>
              Take the first step towards becoming a confident driver.
            </p>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              className="footer-cta"
            >
              Start Registration
              <FaArrowUp size={17} />
            </a>
          </div>

        </div>

        <div className="footer-bottom">
          <p>
            &copy; {SITE_CONFIG.copyrightYear} PAL-DUNAMIS Driving School.
            All rights reserved.
          </p>

          <p>Driving Confidence. Building Safer Roads.</p>
        </div>

      </div>
    </footer>
  );
}
