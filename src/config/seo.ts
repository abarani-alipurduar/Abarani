import type { School } from "./schools";

export const siteUrl = "https://www.abarani.in";

export const businessDetails = {
  name: "Abarani Cloth Shop",
  bengaliName: "আবরনী",
  legalName: "Abarani Cloth Shop",

  address: "Marwari Patty, FGJF+5JM, Rishi Rd, Alipurduar, West Bengal 736121",
  streetAddress: "Marwari Patty, Rishi Road",
  addressLocality: "Alipurduar",
  addressRegion: "West Bengal",
  postalCode: "736121",
  addressCountry: "IN",

  plusCode: "FGJF+5JM",
  googleMapsUrl: "https://share.google/5BjKqnTebwRea1bhZ",

  telephone: "+91-9679249424",
  displayPhone: "+91 96792 49424",

  secondaryTelephone: "+91-9679248494",
  displaySecondaryPhone: "+91 96792 48494",

  whatsappNumber: "919679248494",
  displayWhatsApp: "+91 96792 48494",

  email: "contact@abarani.in",

  openingHours: "Mo-Su 09:00-21:00",

  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday",
      ],
      opens: "09:00",
      closes: "21:00",
    },
  ],

  rating: "4.8",
  reviewCount: "125",

  priceRange: "₹₹",
  currenciesAccepted: "INR",
  paymentAccepted: "Cash, UPI",
};

export const seoKeywords = {
  primary: [
    "Abarani Cloth Shop",
    "Abarani Alipurduar",
    "Abarani Cloth Shop Alipurduar",
    "school uniforms Alipurduar",
    "school dress shop Alipurduar",
    "school uniform manufacturer Alipurduar",
    "school uniform supplier Alipurduar",
    "uniform shop Alipurduar",
    "institutional uniforms West Bengal",
    "institutional tailoring West Bengal",
    "custom tailoring Alipurduar",
    "Marwari Patty cloth store",
    "Rishi Road uniform shop",
    "Dooars school dress supplier",
    "school uniform accessories Alipurduar",
    "school blazers Alipurduar",
    "school sweaters Alipurduar",
    "school belts and ties Alipurduar",
    "Bengali dhotis Alipurduar",
    "traditional Bengali clothing",
    "ethnic wear Alipurduar",
    "daily wear Alipurduar",
    "clothing store Alipurduar",
  ],

  catchments: [
    "Alipurduar Junction",
    "Court More",
    "Babupara",
    "Baneshwar",
    "Samuktala",
    "Kamakhyaguri",
    "Sonapur",
    "Falakata",
    "Tapsikhata",
    "Barobisha",
    "Birpara",
    "Kalchini",
    "Hashimara",
    "Jaigaon",
  ],
};

export function buildWhatsAppLink(message: string): string {
  const cleanPhone = businessDetails.whatsappNumber.replace(/[^\d]/g, "");

  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

export const inquiryMessages = {
  schoolUniform: (schoolName: string, item?: string) =>
    item
      ? `Hi Abarani, I would like to enquire about uniforms and apparel for ${schoolName}, specifically "${item}".`
      : `Hi Abarani, I would like to enquire about uniforms and institutional wear for ${schoolName}.`,

  bespokeTailoring: (schoolName?: string) =>
    schoolName
      ? `Hi Abarani, I would like to enquire about bespoke tailoring services for ${schoolName} uniform.`
      : `Hi Abarani, I would like to enquire about bespoke tailoring and made-to-measure institutional wear.`,

  accessories: (item: string) =>
    `Hi Abarani, I would like to enquire about institutional accessories: "${item}".`,

  dailyEthnic: (item: string) =>
    `Hi Abarani, I am interested in your traditional Bengali wear collection: "${item}".`,

  general: () =>
    `Hi Abarani, I would like to check product availability and store timings at Marwari Patty, Alipurduar.`,
};

export function generateLocalBusinessSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "ClothingStore",
    "@id": `${siteUrl}/#store`,

    name: businessDetails.name,
    alternateName: businessDetails.bengaliName,
    legalName: businessDetails.legalName,

    description:
      "Abarani Cloth Shop in Alipurduar, West Bengal, specialises in school uniforms, institutional uniforms, custom tailoring, school accessories, daily wear and traditional Bengali ethnic wear. Located at Marwari Patty, Rishi Road, Alipurduar.",

    url: `${siteUrl}/`,
    image: `${siteUrl}/logo.jpg`,
    logo: `${siteUrl}/logo.jpg`,

    telephone: businessDetails.telephone,
    email: businessDetails.email,

    priceRange: businessDetails.priceRange,
    currenciesAccepted: businessDetails.currenciesAccepted,
    paymentAccepted: businessDetails.paymentAccepted,

    address: {
      "@type": "PostalAddress",
      streetAddress: businessDetails.streetAddress,
      addressLocality: businessDetails.addressLocality,
      addressRegion: businessDetails.addressRegion,
      postalCode: businessDetails.postalCode,
      addressCountry: businessDetails.addressCountry,
    },

    openingHoursSpecification:
      businessDetails.openingHoursSpecification,

    hasMap: businessDetails.googleMapsUrl,

    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: businessDetails.telephone,
        contactType: "customer service",
        areaServed: "IN",
      },
      {
        "@type": "ContactPoint",
        telephone: businessDetails.secondaryTelephone,
        contactType: "sales",
        areaServed: "IN",
      },
    ],

    areaServed: [
      {
        "@type": "City",
        name: "Alipurduar",
      },
      {
        "@type": "AdministrativeArea",
        name: "Alipurduar District",
      },
      {
        "@type": "Place",
        name: "Dooars Region",
      },
      {
        "@type": "AdministrativeArea",
        name: "West Bengal",
      },
    ],
  };
}

export function generateSchoolPageSchema(school: School) {
  return {
    "@context": "https://schema.org",
    "@type": "CollectionPage",

    name: `${school.name} School Uniforms | Abarani Cloth Shop`,

    description:
      `Explore school uniforms, sweaters, blazers, belts, ties and accessories for ${school.name}, ${school.catchment}, at Abarani Cloth Shop, Alipurduar.`,

    isPartOf: {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      name: businessDetails.name,
      url: `${siteUrl}/`,
    },

    publisher: {
      "@type": "ClothingStore",
      "@id": `${siteUrl}/#store`,
      name: businessDetails.name,
      url: `${siteUrl}/`,
    },

    inLanguage: "en-IN",
  };
}
