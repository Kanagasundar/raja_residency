import { Link } from "react-router-dom";
import { thumbImage, cityImage } from "@/data/images";
import { Seo } from "@/components/common/seo";

const POSTS = [
  { title: "7 heritage havelis in Rajasthan worth the detour", excerpt: "From Udaipur's lakeside palaces to Jodhpur's blue-city havelis, these stays turn a night's rest into the trip's highlight.", tag: "Heritage", image: cityImage("jaipur"), readTime: "6 min read" },
  { title: "The Kerala backwaters, done right: a 4-day itinerary", excerpt: "Houseboats, homestays and the villages in between — how to see Alleppey and Munnar without rushing either.", tag: "Itinerary", image: cityImage("alleppey"), readTime: "8 min read" },
  { title: "Goa beyond the beaches: Assagao's quiet villa scene", excerpt: "Portuguese-era villas, slow mornings and a food scene that rivals the coast.", tag: "Villas", image: cityImage("goa"), readTime: "5 min read" },
  { title: "A first-timer's guide to Himalayan homestays", excerpt: "What to actually expect from a homestay in Manali or Shimla, and how to pick the right one.", tag: "Guide", image: cityImage("shimla"), readTime: "7 min read" },
  { title: "Coorg's coffee estates: where to stay for the harvest season", excerpt: "December through February is peak season on Coorg's plantations — here's where to base yourself.", tag: "Farm Stays", image: cityImage("coorg"), readTime: "4 min read" },
  { title: "Booking a hostel in India: a practical checklist", excerpt: "Dorm vs private pod, what 'female-only' really means, and other things worth checking before you book.", tag: "Hostels", image: thumbImage(27), readTime: "5 min read" },
];

export default function BlogPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <Seo
        title="Blog"
        description="Travel notes, destination guides and stories from the Raja Residency editorial team."
        path="/blog"
      />
      <h1 className="font-display text-3xl sm:text-4xl font-semibold">Stories from the road</h1>
      <p className="text-muted-foreground mt-2 max-w-lg">
        Travel notes, destination guides and the occasional deep-dive from the Raja Residency editorial team.
      </p>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-10">
        {POSTS.map((post) => (
          <Link key={post.title} to="/blog" className="group rounded-2xl overflow-hidden border border-border bg-card">
            <div className="aspect-16/10 overflow-hidden">
              <img src={post.image} alt="" className="size-full object-cover transition-transform duration-500 group-hover:scale-105" />
            </div>
            <div className="p-5">
              <div className="text-xs font-semibold text-primary uppercase tracking-wide">{post.tag}</div>
              <h3 className="font-display font-semibold text-lg mt-2 leading-snug">{post.title}</h3>
              <p className="text-sm text-muted-foreground mt-2 line-clamp-2">{post.excerpt}</p>
              <div className="text-xs text-muted-foreground mt-3">{post.readTime}</div>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
