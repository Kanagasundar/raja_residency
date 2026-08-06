import type * as React from "react";
import { Link } from "react-router-dom";
import { Logo } from "./logo";
import { Separator } from "@/components/ui/separator";

function InstagramGlyph(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}
function FacebookGlyph(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <path d="M15 3h-2a5 5 0 0 0-5 5v3H6v4h2v6h4v-6h3l1-4h-4V8a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}
function XGlyph(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" {...props}>
      <path d="M4 4l16 16M20 4L4 20" />
    </svg>
  );
}
function YoutubeGlyph(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" {...props}>
      <rect x="2.5" y="6" width="19" height="12" rx="4" />
      <path d="M11 10l4 2-4 2z" fill="currentColor" stroke="none" />
    </svg>
  );
}

const COLUMNS = [
  {
    title: "Explore",
    links: [
      { label: "Search stays", to: "/search" },
      { label: "Browse collections", to: "/collections" },
      { label: "Offers & deals", to: "/offers" },
      { label: "Travel guides", to: "/guides" },
      { label: "Blog", to: "/blog" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Raja Residency", to: "/about" },
      { label: "List your property", to: "/become-a-partner" },
      { label: "Raja Rewards", to: "/rewards" },
      { label: "Refer a friend", to: "/referrals" },
      { label: "Gift cards", to: "/gift-cards" },
      { label: "Contact us", to: "/contact" },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Help centre", to: "/support" },
      { label: "FAQs", to: "/faq" },
      { label: "Cancellation options", to: "/support" },
      { label: "Safety & trust", to: "/about" },
    ],
  },
  {
    title: "Legal",
    links: [
      { label: "Terms of service", to: "/terms" },
      { label: "Privacy policy", to: "/privacy" },
      { label: "Cookie policy", to: "/privacy" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="bg-secondary/40 border-t border-border mt-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-2 md:grid-cols-6 gap-10">
          <div className="col-span-2 space-y-4">
            <Logo />
            <p className="text-sm text-muted-foreground max-w-xs">
              Premium stays across India — hotels, resorts, villas, homestays and heritage
              properties, booked effortlessly.
            </p>
            <div className="flex items-center gap-3 pt-1">
              {[InstagramGlyph, FacebookGlyph, XGlyph, YoutubeGlyph].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="flex items-center justify-center size-9 rounded-full bg-card border border-border text-muted-foreground hover:text-primary hover:border-primary/40 transition-colors"
                >
                  <Icon className="size-4" />
                </a>
              ))}
            </div>
          </div>
          {COLUMNS.map((col) => (
            <div key={col.title}>
              <h4 className="text-sm font-semibold mb-4">{col.title}</h4>
              <ul className="space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link to={l.to} className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <Separator className="my-10" />
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
          <p>© 2026 Raja Residency Hospitality Pvt. Ltd. All rights reserved.</p>
          <p>Made with care for travellers across India</p>
        </div>
      </div>
    </footer>
  );
}
