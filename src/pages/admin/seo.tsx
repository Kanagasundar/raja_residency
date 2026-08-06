import * as React from "react";
import { toast } from "sonner";
import { Search as SearchIcon, Globe, FileCode2, GitBranch, Braces } from "lucide-react";
import { AdminPage } from "@/components/admin/admin-page";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { SEO_PAGES } from "@/data/admin-content";
import type { SeoPageMeta } from "@/types";

export default function AdminSeoPage() {
  const [pages, setPages] = React.useState(SEO_PAGES);
  const [selected, setSelected] = React.useState<SeoPageMeta | null>(null);
  const [draft, setDraft] = React.useState<SeoPageMeta | null>(null);

  const openEdit = (p: SeoPageMeta) => {
    setSelected(p);
    setDraft({ ...p });
  };

  const save = () => {
    if (!draft) return;
    setPages((prev) => prev.map((p) => (p.id === draft.id ? draft : p)));
    toast.success(`SEO metadata updated for ${draft.page}`);
    setSelected(null);
  };

  return (
    <AdminPage title="SEO management" description="Meta tags, canonical URLs and indexing controls">
      <div className="space-y-3 mb-8">
        {pages.map((p) => (
          <Card key={p.id} className="py-4">
            <CardContent className="px-4 flex items-center justify-between gap-3 flex-wrap">
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-sm">{p.page}</span>
                  <Badge variant="outline" className="font-mono text-[11px]">{p.path}</Badge>
                  {!p.indexable && <Badge variant="destructive" className="text-[10px]">Noindex</Badge>}
                </div>
                <div className="text-sm text-muted-foreground mt-1 truncate max-w-2xl">{p.metaTitle}</div>
                <div className="text-xs text-muted-foreground mt-0.5 truncate max-w-2xl">{p.metaDescription}</div>
              </div>
              <Button variant="outline" size="sm" onClick={() => openEdit(p)} className="shrink-0">Edit metadata</Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <PlaceholderCard icon={FileCode2} title="robots.txt" description="Control crawler access rules" />
        <PlaceholderCard icon={GitBranch} title="Sitemap.xml" description="Auto-generated sitemap submission" />
        <PlaceholderCard icon={Braces} title="Schema.org markup" description="Structured data for rich snippets" />
        <PlaceholderCard icon={Globe} title="Redirect management" description="301/302 redirect rules" />
      </div>

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="max-w-lg">
          {draft && (
            <>
              <DialogHeader>
                <DialogTitle>Edit SEO — {draft.page}</DialogTitle>
                <DialogDescription>{draft.path}</DialogDescription>
              </DialogHeader>
              <div className="space-y-4">
                <div className="space-y-1.5"><Label>Meta title</Label><Input value={draft.metaTitle} onChange={(e) => setDraft({ ...draft, metaTitle: e.target.value })} /></div>
                <div className="space-y-1.5"><Label>Meta description</Label><Textarea rows={3} value={draft.metaDescription} onChange={(e) => setDraft({ ...draft, metaDescription: e.target.value })} /></div>
                <div className="space-y-1.5"><Label>Canonical URL</Label><Input value={draft.canonicalUrl} onChange={(e) => setDraft({ ...draft, canonicalUrl: e.target.value })} /></div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Open Graph image set</span>
                  <Switch checked={draft.ogImageSet} onCheckedChange={(v) => setDraft({ ...draft, ogImageSet: v })} />
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm">Indexable by search engines</span>
                  <Switch checked={draft.indexable} onCheckedChange={(v) => setDraft({ ...draft, indexable: v })} />
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setSelected(null)}>Cancel</Button>
                <Button onClick={save}>Save changes</Button>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>
    </AdminPage>
  );
}

function PlaceholderCard({ icon: Icon, title, description }: { icon: typeof Globe; title: string; description: string }) {
  return (
    <Card className="border-primary/20 bg-primary/5">
      <CardHeader className="items-center text-center px-5">
        <Icon className="size-6 text-primary mb-1" />
        <CardTitle className="text-sm">{title}</CardTitle>
        <CardDescription className="text-xs">{description}</CardDescription>
      </CardHeader>
      <CardContent className="px-5 text-center">
        <Badge variant="soft">In development</Badge>
      </CardContent>
    </Card>
  );
}
