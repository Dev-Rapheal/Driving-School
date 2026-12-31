import { FaWhatsapp } from "react-icons/fa";
import { SITE_CONFIG } from "@/lib/constants";

export default function WhatsAppButton() {
  const message =
    "Hello PAL-DUNAMIS Driving School. I would like to know more about your driving lessons.";

  const whatsappLink = `https://wa.me/${SITE_CONFIG.contact.whatsapp}?text=${encodeURIComponent(message)}`;

  return (
    <a
      href={whatsappLink}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Chat with PAL-DUNAMIS Driving School on WhatsApp"
    >
      <FaWhatsapp size={25} />
      <span>Chat with us</span>
    </a>
  );
}

