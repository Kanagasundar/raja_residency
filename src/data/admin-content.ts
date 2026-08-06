import type { CmsContentItem, SeoPageMeta } from "@/types";

export const CMS_CONTENT: CmsContentItem[] = [
  { id: "cms-1", title: "7 heritage havelis in Rajasthan worth the detour", type: "Blog post", status: "published", author: "Ritu Chandra", updatedOn: "2 Aug 2026" },
  { id: "cms-2", title: "The Kerala backwaters, done right: a 4-day itinerary", type: "Blog post", status: "published", author: "Ritu Chandra", updatedOn: "30 Jul 2026" },
  { id: "cms-3", title: "A first-timer's guide to Himalayan homestays", type: "Travel guide", status: "draft", author: "Ananya Sharma", updatedOn: "28 Jul 2026" },
  { id: "cms-4", title: "Monsoon getaway sale — homepage banner", type: "Banner", status: "published", author: "Marketing Team", updatedOn: "1 Aug 2026" },
  { id: "cms-5", title: "Independence Day weekend campaign", type: "Banner", status: "scheduled", author: "Marketing Team", updatedOn: "4 Aug 2026" },
  { id: "cms-6", title: "Homepage hero — Goa beaches", type: "Hero slide", status: "published", author: "Design Team", updatedOn: "20 Jul 2026" },
  { id: "cms-7", title: "Homepage hero — Rajasthan heritage", type: "Hero slide", status: "published", author: "Design Team", updatedOn: "20 Jul 2026" },
  { id: "cms-8", title: "About Raja Residency", type: "Page", status: "published", author: "Content Team", updatedOn: "15 Jun 2026" },
  { id: "cms-9", title: "Terms of Service", type: "Page", status: "published", author: "Legal Team", updatedOn: "1 Jul 2026" },
  { id: "cms-10", title: "Privacy Policy", type: "Page", status: "published", author: "Legal Team", updatedOn: "1 Jul 2026" },
  { id: "cms-11", title: "Coorg coffee estates — winter feature", type: "Travel guide", status: "draft", author: "Ritu Chandra", updatedOn: "3 Aug 2026" },
];

export const SEO_PAGES: SeoPageMeta[] = [
  { id: "seo-1", page: "Homepage", path: "/", metaTitle: "Raja Residency — Premium Stays Across India", metaDescription: "Book premium hotels, resorts, villas and heritage stays across India — verified properties, transparent pricing.", canonicalUrl: "https://rajaresidency.in/", ogImageSet: true, indexable: true },
  { id: "seo-2", page: "Search results", path: "/search", metaTitle: "Search Stays Across India | Raja Residency", metaDescription: "Filter by city, price, amenities and property type to find your next stay.", canonicalUrl: "https://rajaresidency.in/search", ogImageSet: true, indexable: true },
  { id: "seo-3", page: "Property detail (template)", path: "/property/:slug", metaTitle: "{Property Name} — Book Now | Raja Residency", metaDescription: "{Property Name} in {City} — see photos, reviews, amenities and live pricing.", canonicalUrl: "https://rajaresidency.in/property/{slug}", ogImageSet: true, indexable: true },
  { id: "seo-4", page: "Blog", path: "/blog", metaTitle: "Travel Stories & Guides | Raja Residency", metaDescription: "Destination guides, itineraries and travel tips from the Raja Residency editorial team.", canonicalUrl: "https://rajaresidency.in/blog", ogImageSet: false, indexable: true },
  { id: "seo-5", page: "About", path: "/about", metaTitle: "About Us | Raja Residency", metaDescription: "Learn about Raja Residency's mission to make booking a stay in India effortless and trustworthy.", canonicalUrl: "https://rajaresidency.in/about", ogImageSet: true, indexable: true },
  { id: "seo-6", page: "Offers", path: "/offers", metaTitle: "Deals & Offers | Raja Residency", metaDescription: "Save on your next stay with limited-time offers and bank discounts.", canonicalUrl: "https://rajaresidency.in/offers", ogImageSet: false, indexable: true },
];
