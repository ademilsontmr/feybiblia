import { absoluteUrl } from "@/lib/site";
import {
  PROTESTANT_DENOMINATION_FAMILIES,
  denominationFamilyArticlePath,
} from "@/lib/protestantDenominationsNav";

export function protestantDenominationsHubItemListJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Protestant denomination and movement guides",
    numberOfItems: PROTESTANT_DENOMINATION_FAMILIES.length,
    itemListElement: PROTESTANT_DENOMINATION_FAMILIES.map((family, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: family.label,
      url: absoluteUrl(denominationFamilyArticlePath(family.slug)),
    })),
  };
}
