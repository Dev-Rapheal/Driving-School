
// "use client";

// import Link from "next/link";
// import { usePathname } from "next/navigation";
// import { useEffect, useState } from "react";
// import {
//   ArrowUpRight,
//   Menu,
//   X,
//   Phone,
// } from "lucide-react";

// import { SITE_CONFIG } from "@/lib/constants";

// export default function SiteHeader() {
//   const pathname = usePathname();
//   const [menuOpen, setMenuOpen] = useState(false);

//   useEffect(() => {
//     setMenuOpen(false);
//   }, [pathname]);

//   useEffect(() => {
//     if (!menuOpen) return;

//     const closeOnEscape = (event: KeyboardEvent) => {
//       if (event.key === "Escape") {
//         setMenuOpen(false);
//       }
//     };

//     document.addEventListener("keydown", closeOnEscape);
//     document.body.style.overflow = "hidden";

//     return () => {
//       document.removeEventListener("keydown", closeOnEscape);
//       document.body.style.overflow = "";
//     };
//   }, [menuOpen]);

//   const whatsappLink = `https://wa.me/${SITE_CONFIG.contact.whatsapp}?text=${encodeURIComponent(
//     "Hello PAL-DUNAMIS Driving School, I would like to make an enquiry about your driving lessons."
//   )}`;

//   return (
//     <header className="site-header">
//       <div className="header-container">

//         <Link
//           href="/"
//           className="brand"
//           aria-label="PAL-DUNAMIS Driving School homepage"
//         >
//           <span className="brand-icon">P</span>

//           <span className="brand-text">
//             <strong>PAL-DUNAMIS</strong>
//             <small>DRIVING SCHOOL</small>
//           </span>
//         </Link>

//         <nav className="desktop-navigation">
//           {SITE_CONFIG.navigation.map((item) => (
//             <Link
//               key={item.href}
//               href={item.href}
//               className={`nav-link ${
//                 pathname === item.href ? "nav-link-active" : ""
//               }`}
//             >
//               {item.label}
//             </Link>
//           ))}
//         </nav>

//         <div className="header-actions">
//           <a
//             href={whatsappLink}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="header-cta"
//           >
//             Register Now
//             <ArrowUpRight size={17} />
//           </a>

//           <button
//             type="button"
//             className="mobile-menu-button"
//             onClick={() => setMenuOpen(!menuOpen)}
//             aria-label={menuOpen ? "Close menu" : "Open menu"}
//             aria-expanded={menuOpen}
//             aria-controls="mobile-navigation"
//           >
//             {menuOpen ? <X size={25} /> : <Menu size={25} />}
//           </button>
//         </div>
//       </div>

//       <div
//         className={`mobile-navigation ${
//           menuOpen ? "mobile-navigation-open" : ""
//         }`}
//         id="mobile-navigation"
//         aria-hidden={!menuOpen}
//         inert={!menuOpen}
//       >
//         <nav className="mobile-navigation-links">
//           {SITE_CONFIG.navigation.map((item) => (
//             <Link
//               key={item.href}
//               href={item.href}
//               onClick={() => setMenuOpen(false)}
//               className={`mobile-nav-link ${
//                 pathname === item.href ? "nav-link-active" : ""
//               }`}
//               tabIndex={menuOpen ? 0 : -1}
//             >
//               {item.label}
//               <ArrowUpRight size={17} />
//             </Link>
//           ))}

//           <a
//             href={whatsappLink}
//             target="_blank"
//             rel="noopener noreferrer"
//             className="mobile-register-button"
//             tabIndex={menuOpen ? 0 : -1}
//           >
//             Register for Driving Lessons
//             <ArrowUpRight size={18} />
//           </a>

//           <a
//             href={`tel:${SITE_CONFIG.contact.whatsapp}`}
//             className="mobile-phone-link"
//             tabIndex={menuOpen ? 0 : -1}
//           >
//             <Phone size={17} />
//             Call PAL-DUNAMIS
//           </a>
//         </nav>
//       </div>
//     </header>
//   );
// }






"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";

import {
  ArrowUpRight,
  Menu,
  X,
  Phone,
} from "lucide-react";
import Image from "next/image";

import { SITE_CONFIG } from "@/lib/constants";

export default function SiteHeader() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;

    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    document.addEventListener("keydown", closeOnEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", closeOnEscape);
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const whatsappLink = `https://wa.me/${SITE_CONFIG.contact.whatsapp}?text=${encodeURIComponent(
    "Hello PAL-DUNAMIS Driving School, I would like to make an enquiry about your driving lessons."
  )}`;

  return (
    <header className="site-header">
      <div className="header-container">
        <Link
          href="/"
          className="brand grid"
          aria-label="PAL-DUNAMIS Driving School homepage"
        >
          {/* <span className="brand-icon">P</span>

          <span className="brand-text">
            <strong>PAL-DUNAMIS</strong>
            </span> */}
          <Image src={"/logo/pal-logo1.png"} width={100} height={100} className="" alt="brand logo" />
            <small>DRIVING SCHOOL</small>
        </Link>

        <nav className="desktop-navigation">
          {SITE_CONFIG.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`nav-link ${
                pathname === item.href ? "nav-link-active" : ""
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="header-actions">
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="header-cta"
          >
            Register Now
            {}
            <ArrowUpRight className="header-cta-icon" size={17} />
          </a>

          <button
            type="button"
            className="mobile-menu-button"
            onClick={() => setMenuOpen((previous) => !previous)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
          >
            {menuOpen ? <X size={25} /> : <Menu size={25} />}
          </button>
        </div>
      </div>

      <div
        className={`mobile-navigation ${
          menuOpen ? "mobile-navigation-open" : ""
        }`}
        id="mobile-navigation"
        aria-hidden={!menuOpen}
        inert={!menuOpen}
      >
        <nav className="mobile-navigation-links">
          {SITE_CONFIG.navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              className={`mobile-nav-link ${
                pathname === item.href ? "nav-link-active" : ""
              }`}
              tabIndex={menuOpen ? 0 : -1}
            >
              {item.label}
              <ArrowUpRight size={17} />
            </Link>
          ))}

          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="mobile-register-button"
            tabIndex={menuOpen ? 0 : -1}
          >
            Register for Driving Lessons
            <ArrowUpRight size={18} />
          </a>

          <a
            href={`tel:${SITE_CONFIG.contact.phone.replace(/\s/g, "")}`}
            className="mobile-phone-link"
            tabIndex={menuOpen ? 0 : -1}
          >
            <Phone size={17} />
            Call PAL-DUNAMIS
          </a>
        </nav>
      </div>
    </header>
  );
}

