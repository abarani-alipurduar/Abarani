import type { Metadata } from "next";
import SchoolSearch from "@/components/SchoolSearch";
import UniformArticles from "@/components/UniformArticles";

const siteUrl = "https://www.abarani.in";

export const metadata: Metadata = {
  title: "School Uniforms in Alipurduar | Abarani Cloth Shop",

  description:
    "Find school uniforms, dresses, blazers, sweaters, ties and accessories for 125+ schools and institutions across Alipurduar and the Dooars, North Bengal.",

  alternates: {
    canonical: "/schools",
  },

  openGraph: {
    title: "School Uniforms in Alipurduar | Abarani Cloth Shop",
    description:
      "Search our directory of schools and institutions across Alipurduar and the Dooars for uniforms, accessories and custom tailoring.",
    url: `${siteUrl}/schools`,
    siteName: "Abarani Cloth Shop",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: `${siteUrl}/images/hero/school-uniforms.jpg`,
        alt: "School uniforms at Abarani Cloth Shop, Alipurduar",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "School Uniforms in Alipurduar | Abarani Cloth Shop",
    description:
      "Explore school uniforms and institutional apparel for schools across Alipurduar and the Dooars.",
    images: [`${siteUrl}/images/hero/school-uniforms.jpg`],
  },
};

export default function SchoolsDirectoryPage() {
  return (
    <div className="w-full flex flex-col">
      {/* Deep Royal Navy Hero Banner */}
      <section className="bg-navy py-16 sm:py-20 text-center text-white border-b border-navy-dark">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-white tracking-tight">
            Partner Schools &amp; Institutions
          </h1>

          <p className="font-sans text-sm sm:text-base text-white/85 max-w-2xl mx-auto leading-relaxed">
            Explore our featured partner institutions below, or search by name to look up any school in our Alipurduar and Dooars record.
          </p>
        </div>
      </section>

      {/* Main Directory & Search Section */}
      <div className="w-full bg-background pt-10 lg:pt-16 pb-4">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="sr-only">
            Featured Institutions and School Initials Search
          </h2>

          {/* Institutional Search & Featured List */}
          <SchoolSearch />

          {/* Uniform Articles & Accessories */}
          <div className="mt-10 -mx-4 sm:-mx-6 lg:-mx-8">
            <UniformArticles />
          </div>
        </div>
      </div>
    </div>
  );
}
