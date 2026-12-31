// import { SITE_CONFIG } from "@/lib/constants";

// const structuredData = {
//   "@context": "https://schema.org",
//   "@type": "DrivingSchool",
//   name: SITE_CONFIG.name,
//   description: SITE_CONFIG.description,
//   areaServed: {
//     "@type": "City",
//     name: "Abuja",
//     containedInPlace: {
//       "@type": "AdministrativeArea",
//       name: "Federal Capital Territory, Nigeria",
//     },
//   },
// };

// export default function LocalBusinessSchema() {
//   return (
//     <script
//       type="application/ld+json"
//       dangerouslySetInnerHTML={{
//         __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
//       }}
//     />
//   );
// }



import { SITE_CONFIG } from "@/lib/constants";

const BUSINESS_DETAILS = {
  address: {
    streetAddress: "Suite 23/25C, Na'Allah Plaza (Opposite AA Rano Filling Station), Karshi, Abuja.",
    postalCode: "900001",
  },

  contact: {
    telephone: "+234 807 454 7125",
    email: "paldunamisdrivingschool@gmail.com",
  },

  location: {
    latitude: 9.0765,
    longitude: 7.3986,
  },

  openingHours: [
    "Mo-Fr 08:00-17:00",
    "Sa 09:00-15:00",
  ],

  priceRange: "70,000",

  website: "https://www.example.com",
};

const structuredData = {
  "@context": "https://schema.org",
  "@type": "DrivingSchool",

  name: SITE_CONFIG.name,
  description: SITE_CONFIG.description,
  url: BUSINESS_DETAILS.website,

  telephone: BUSINESS_DETAILS.contact.telephone,
  email: BUSINESS_DETAILS.contact.email,

  address: {
    "@type": "PostalAddress",
    streetAddress: BUSINESS_DETAILS.address.streetAddress,
    addressLocality: SITE_CONFIG.location.city,
    addressRegion: SITE_CONFIG.location.state,
    postalCode: BUSINESS_DETAILS.address.postalCode,
    addressCountry: "NG",
  },

  geo: {
    "@type": "GeoCoordinates",
    latitude: BUSINESS_DETAILS.location.latitude,
    longitude: BUSINESS_DETAILS.location.longitude,
  },

  areaServed: {
    "@type": "City",
    name: SITE_CONFIG.location.city,
    containedInPlace: {
      "@type": "AdministrativeArea",
      name: "Federal Capital Territory, Nigeria",
    },
  },

  openingHours: BUSINESS_DETAILS.openingHours,
  priceRange: BUSINESS_DETAILS.priceRange,
};

export default function LocalBusinessSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
      }}
    />
  );
}
