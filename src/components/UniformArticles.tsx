import { MessageSquare, Phone } from "lucide-react";
import { businessDetails, buildWhatsAppLink } from "@/config/seo";

const UNIFORM_ARTICLES = [
  "Shirt",
  "Pant",
  "Skirt",
  "Tie",
  "Tie Pin",
  "Belt",
  "Badge",
  "Socks",
  "Blazer",
  "Sweater",
  "Hoodie",
  "House Uniform",
];

export default function UniformArticles() {
  const whatsappUrl = buildWhatsAppLink(
    `Hi Abarani, I would like to enquire about school uniform articles (${UNIFORM_ARTICLES.join(", ")}).`
  );

  return (
    <section
      id="uniform-articles"
      className="py-12 sm:py-16 bg-background scroll-mt-24"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white rounded-3xl border-[1.5px] border-navy/18 px-6 py-10 sm:px-12 sm:py-14 shadow-[0_2px_8px_rgba(10,25,47,0.04)] text-center">
          <span className="text-xs font-poppins font-semibold uppercase tracking-widest text-gold-antique">
            Available In Store
          </span>

          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-navy mt-2">
            Uniform Articles &amp; Accessories
          </h2>

          <p className="text-sm sm:text-base text-charcoal font-sans max-w-2xl mx-auto leading-relaxed mt-3">
            Complete school uniform sets and individual articles stocked and tailored to institution standards at Marwari Patty, Alipurduar.
          </p>

          {/* Clean single-block typographic names list */}
          <ul
            aria-label="Available uniform articles and accessories"
            className="mt-8 mb-9 max-w-3xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-x-6 gap-y-3 text-left sm:text-center border-y border-navy/10 py-7"
          >
            {UNIFORM_ARTICLES.map((item) => (
              <li
                key={item}
                className="flex items-center sm:justify-center gap-2 text-sm sm:text-[15px] font-poppins font-medium text-navy"
              >
                <span
                  className="w-1.5 h-1.5 rounded-full bg-gold flex-shrink-0"
                  aria-hidden="true"
                />
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-center justify-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-pill btn-pill-gold w-full sm:w-auto"
            >
              <MessageSquare className="w-4 h-4 text-navy" />
              <span>Enquire via WhatsApp</span>
            </a>

            <a
              href={`tel:${businessDetails.telephone}`}
              className="btn-pill btn-pill-outline w-full sm:w-auto"
            >
              <Phone className="w-3.5 h-3.5 text-gold-dark" />
              <span>Call ({businessDetails.displayPhone})</span>
            </a>

            <a
              href={`tel:${businessDetails.secondaryTelephone}`}
              className="btn-pill btn-pill-outline w-full sm:w-auto"
            >
              <Phone className="w-3.5 h-3.5 text-gold-dark" />
              <span>Call ({businessDetails.displaySecondaryPhone})</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
