import {
  Shirt,
  Scissors,
  Ribbon,
  Shield,
  Award,
  Layers,
  Sparkles,
  Snowflake,
  Users,
  Pin,
  MessageSquare,
  CheckCircle2,
} from "lucide-react";
import { buildWhatsAppLink } from "@/config/seo";

interface UniformArticle {
  name: string;
  tag: string;
  icon: "shirt" | "pant" | "skirt" | "tie" | "tie-pin" | "belt" | "badge" | "socks" | "blazer" | "sweater" | "hoodie" | "house";
}

const UNIFORM_ARTICLES: UniformArticle[] = [
  { name: "Shirt", tag: "Half & Full Sleeve", icon: "shirt" },
  { name: "Pant", tag: "Regular & Elastic Waist", icon: "pant" },
  { name: "Skirt", tag: "Box Pleated & Tunic", icon: "skirt" },
  { name: "Tie", tag: "Woven & Clip-On", icon: "tie" },
  { name: "Tie Pin", tag: "Polished Brass & Crest", icon: "tie-pin" },
  { name: "Belt", tag: "Webbed & Crest Buckle", icon: "belt" },
  { name: "Badge", tag: "Metal & Embroidered", icon: "badge" },
  { name: "Socks", tag: "Combed Cotton Ribbed", icon: "socks" },
  { name: "Blazer", tag: "Tailored Winter Coat", icon: "blazer" },
  { name: "Sweater", tag: "V-Neck Knit Pullover", icon: "sweater" },
  { name: "Hoodie", tag: "Fleece Zip & Pullover", icon: "hoodie" },
  { name: "House Uniform", tag: "Sports & House Colors", icon: "house" },
];

function ArticleIcon({ type }: { type: UniformArticle["icon"] }) {
  const cls = "w-5 h-5 text-navy";
  switch (type) {
    case "shirt":
      return <Shirt className={cls} />;
    case "pant":
      return <Scissors className={cls} />;
    case "skirt":
      return <Sparkles className={cls} />;
    case "tie":
      return <Ribbon className={cls} />;
    case "tie-pin":
      return <Pin className={cls} />;
    case "belt":
      return <Layers className={cls} />;
    case "badge":
      return <Award className={cls} />;
    case "socks":
      return <CheckCircle2 className={cls} />;
    case "blazer":
      return <Shield className={cls} />;
    case "sweater":
      return <Snowflake className={cls} />;
    case "hoodie":
      return <Shirt className={cls} />;
    case "house":
      return <Users className={cls} />;
  }
}

export default function UniformArticles() {
  return (
    <section
      id="uniform-articles"
      className="py-16 bg-background border-t border-navy/10 scroll-mt-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="font-poppins text-xs uppercase tracking-widest text-gold-antique font-bold">
            Available In Store
          </span>
          <h2 className="font-serif text-2xl sm:text-4xl font-bold text-navy">
            Uniform Articles &amp; Accessories
          </h2>
          <p className="text-sm sm:text-base text-charcoal font-sans">
            Complete 12-item school uniform articles stocked and tailored to institution standards at Marwari Patty, Alipurduar.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-5">
          {UNIFORM_ARTICLES.map((article) => {
            const whatsappUrl = buildWhatsAppLink(
              `Hi Abarani, I would like to enquire about "${article.name}" for my school uniform.`
            );

            return (
              <div
                key={article.name}
                className="bg-white rounded-3xl border-[1.5px] border-navy/18 p-5 sm:p-6 flex flex-col justify-between shadow-[0_2px_8px_rgba(10,25,47,0.04)] hover:border-gold hover:shadow-[0_8px_24px_rgba(10,25,47,0.08)] hover:-translate-y-0.5 transition-all duration-300"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="w-10 h-10 rounded-full bg-[#F2EEE7] border border-navy/12 flex items-center justify-center flex-shrink-0">
                      <ArticleIcon type={article.icon} />
                    </div>
                    <span className="text-[11px] font-poppins font-semibold text-emerald-800 bg-emerald-50 border border-emerald-200/80 px-2 py-0.5 rounded">
                      In Stock
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif text-lg font-bold text-navy leading-snug">
                      {article.name}
                    </h3>
                    <p className="text-xs text-charcoal/85 font-sans mt-0.5">
                      {article.tag}
                    </p>
                  </div>
                </div>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 pt-3 border-t border-navy/10 flex items-center justify-between gap-2 min-h-[44px] w-full text-xs font-poppins font-semibold text-navy hover:text-gold-dark transition-colors"
                  aria-label={`Enquire on WhatsApp about ${article.name}`}
                >
                  <span>Enquire</span>
                  <MessageSquare className="w-3.5 h-3.5 text-gold-dark flex-shrink-0" />
                </a>
              </div>
            );
          })}
        </div>

        {/* Full-Set WhatsApp CTA Banner */}
        <div className="mt-10 bg-navy rounded-3xl border-[1.5px] border-gold/40 p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-pearl shadow-[0_2px_8px_rgba(10,25,47,0.08)]">
          <div className="text-center sm:text-left">
            <h3 className="font-serif text-lg sm:text-xl font-bold text-pearl">
              Need a Complete Uniform Set?
            </h3>
            <p className="text-xs sm:text-sm text-pearl/80 font-sans mt-1">
              Send your school name and size on WhatsApp to confirm all 12 uniform articles together.
            </p>
          </div>
          <a
            href={buildWhatsAppLink(
              "Hi Abarani, I would like to enquire about a complete school uniform set (Shirt, Pant, Skirt, Tie, Tie Pin, Belt, Badge, Socks, Blazer, Sweater, Hoodie, House Uniform)."
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-pill btn-pill-gold flex-shrink-0 w-full sm:w-auto"
          >
            <MessageSquare className="w-4 h-4 text-navy" />
            <span>Ask Store</span>
          </a>
        </div>
      </div>
    </section>
  );
}
