import { Link } from "react-router-dom";
import { Compass, CalendarDays, PartyPopper, Sun, Utensils, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { thumbImage } from "@/data/images";
import { Seo } from "@/components/common/seo";

const DESTINATION_GUIDES = [
  { title: "Udaipur in 3 days: palaces, lakes and sunset boat rides", city: "Udaipur", image: thumbImage(32), readTime: "7 min" },
  { title: "First-timer's guide to Goa: beaches beyond the guidebooks", city: "Goa", image: thumbImage(18), readTime: "8 min" },
  { title: "Munnar's tea trails: the routes locals actually walk", city: "Munnar", image: thumbImage(9), readTime: "6 min" },
  { title: "Jodhpur's Blue City: getting lost on purpose", city: "Jodhpur", image: thumbImage(29), readTime: "5 min" },
];

const WEEKEND_TRIPS = [
  { title: "48 hours in Rishikesh: rafting, cafes and river-side yoga", from: "Delhi NCR", image: thumbImage(25) },
  { title: "A quick escape to Coorg from Bengaluru", from: "Bengaluru", image: thumbImage(37) },
  { title: "Alibaug-style relaxation, minus the ferry: Alleppey weekend", from: "Kochi", image: thumbImage(6) },
];

const FESTIVAL_TRAVEL = [
  { title: "Diwali in Jaipur: the Pink City lit up", festival: "Diwali", window: "Oct – Nov" },
  { title: "Onam in Kerala: backwater regattas and feasts", festival: "Onam", window: "Aug – Sep" },
  { title: "Holi in the hills: colour festivals away from the crowds", festival: "Holi", window: "March" },
];

const SEASONAL = [
  { title: "Monsoon in the Western Ghats: Coorg and Munnar turn green", season: "Monsoon (Jun–Sep)" },
  { title: "Winter in Rajasthan: heritage stays at their most magical", season: "Winter (Nov–Feb)" },
  { title: "Summer in the Himalayas: Manali and Shimla cool escapes", season: "Summer (Apr–Jun)" },
];

const LOCAL_EXPERIENCES = [
  { title: "Cooking class with a Kerala homestay family", city: "Alleppey", icon: Utensils },
  { title: "Sunrise camel safari in the Thar desert", city: "Jodhpur", icon: Sun },
  { title: "Coffee estate walk and roasting demo", city: "Coorg", icon: Compass },
  { title: "Heritage walk through Udaipur's old city", city: "Udaipur", icon: Compass },
];

export default function GuidesPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-12">
      <Seo
        title="Travel Guides"
        description="Destination guides, weekend trips, festival travel and seasonal picks to help you plan your next trip across India."
        path="/guides"
      />
      <Badge variant="soft" className="mb-3"><Compass className="size-3" /> Travel guides</Badge>
      <h1 className="font-display text-3xl sm:text-4xl font-semibold">Plan your trip like a local</h1>
      <p className="text-muted-foreground mt-3 max-w-lg">Destination guides, weekend getaways, festival calendars and seasonal picks.</p>

      <Tabs defaultValue="destinations" className="mt-8">
        <TabsList className="flex-wrap h-auto">
          <TabsTrigger value="destinations">Destination guides</TabsTrigger>
          <TabsTrigger value="weekend">Weekend trips</TabsTrigger>
          <TabsTrigger value="festival">Festival travel</TabsTrigger>
          <TabsTrigger value="seasonal">Seasonal picks</TabsTrigger>
          <TabsTrigger value="local">Local experiences</TabsTrigger>
        </TabsList>

        <TabsContent value="destinations" className="mt-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DESTINATION_GUIDES.map((g) => (
              <Link key={g.title} to="/blog" className="group rounded-2xl overflow-hidden border border-border bg-card">
                <div className="aspect-4/3 overflow-hidden"><img src={g.image} alt="" className="size-full object-cover group-hover:scale-105 transition-transform duration-300" /></div>
                <div className="p-4">
                  <Badge variant="outline" className="text-[10px] mb-2">{g.city}</Badge>
                  <h3 className="font-display font-semibold text-sm leading-snug">{g.title}</h3>
                  <div className="text-xs text-muted-foreground mt-2 flex items-center gap-1"><Clock className="size-3" /> {g.readTime} read</div>
                </div>
              </Link>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="weekend" className="mt-8">
          <div className="grid sm:grid-cols-3 gap-6">
            {WEEKEND_TRIPS.map((g) => (
              <Link key={g.title} to="/search" className="group rounded-2xl overflow-hidden border border-border bg-card">
                <div className="aspect-16/10 overflow-hidden"><img src={g.image} alt="" className="size-full object-cover group-hover:scale-105 transition-transform duration-300" /></div>
                <div className="p-4">
                  <div className="text-xs text-muted-foreground flex items-center gap-1"><CalendarDays className="size-3" /> From {g.from}</div>
                  <h3 className="font-display font-semibold text-sm leading-snug mt-1.5">{g.title}</h3>
                </div>
              </Link>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="festival" className="mt-8 space-y-3">
          {FESTIVAL_TRAVEL.map((f) => (
            <Link key={f.title} to="/search" className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5 hover:shadow-soft transition-shadow">
              <div className="flex items-center gap-3.5">
                <div className="flex items-center justify-center size-11 rounded-xl bg-accent/15 text-accent shrink-0"><PartyPopper className="size-5" /></div>
                <div>
                  <div className="font-medium text-sm">{f.title}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{f.festival}</div>
                </div>
              </div>
              <Badge variant="outline">{f.window}</Badge>
            </Link>
          ))}
        </TabsContent>

        <TabsContent value="seasonal" className="mt-8 space-y-3">
          {SEASONAL.map((s) => (
            <Link key={s.title} to="/search" className="flex items-center justify-between gap-4 rounded-2xl border border-border bg-card p-5 hover:shadow-soft transition-shadow">
              <div className="flex items-center gap-3.5">
                <div className="flex items-center justify-center size-11 rounded-xl bg-info/10 text-info shrink-0"><Sun className="size-5" /></div>
                <div className="font-medium text-sm">{s.title}</div>
              </div>
              <Badge variant="outline">{s.season}</Badge>
            </Link>
          ))}
        </TabsContent>

        <TabsContent value="local" className="mt-8">
          <div className="grid sm:grid-cols-2 gap-4">
            {LOCAL_EXPERIENCES.map((e) => (
              <div key={e.title} className="flex items-center gap-3.5 rounded-2xl border border-border bg-card p-5">
                <div className="flex items-center justify-center size-11 rounded-xl bg-primary/10 text-primary shrink-0"><e.icon className="size-5" /></div>
                <div>
                  <div className="font-medium text-sm">{e.title}</div>
                  <div className="text-xs text-muted-foreground mt-0.5">{e.city}</div>
                </div>
              </div>
            ))}
          </div>
          <Badge variant="soft" className="mt-4">Bookable experiences coming soon</Badge>
        </TabsContent>
      </Tabs>
    </div>
  );
}
