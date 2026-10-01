import { Analytics } from "@/components/site/Analytics";
import { FloatingLine } from "@/components/site/FloatingLine";
import { JsonLd } from "@/components/site/JsonLd";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteHeader } from "@/components/site/SiteHeader";
import { business } from "@/data/business";
import { priceRangeLabel } from "@/data/pricing";
import { siteUrl } from "@/lib/site";

const businessJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: business.brand,
  url: siteUrl,
  image: `${siteUrl}${business.avatar}`,
  priceRange: priceRangeLabel(),
  telephone: "+66630326643",
  email: business.email,
  areaServed: { "@type": "AdministrativeArea", name: business.province },
  address: { "@type": "PostalAddress", addressLocality: business.province, addressCountry: "TH" },
  founder: { "@type": "Person", name: business.nameTh },
  sameAs: [business.lineUrl],
};

export default function SalesLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <JsonLd data={businessJsonLd} />
      <SiteHeader />
      <main>{children}</main>
      <SiteFooter />
      <FloatingLine />
      <Analytics />
    </>
  );
}
