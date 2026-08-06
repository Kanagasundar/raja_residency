import * as React from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { Search, Star, MapPin, ExternalLink, Ban, CheckCircle2, Trash2, Sparkles } from "lucide-react";
import { AdminPage } from "@/components/admin/admin-page";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { PROPERTIES } from "@/data/properties";
import { PLATFORM_OWNERS } from "@/data/admin";
import { formatINR } from "@/lib/format";
import type { Property } from "@/types";

export default function AdminPropertiesPage() {
  const [query, setQuery] = React.useState("");
  const [typeFilter, setTypeFilter] = React.useState("all");
  const [suspended, setSuspended] = React.useState<Set<string>>(new Set());
  const [featured, setFeatured] = React.useState<Set<string>>(new Set(PROPERTIES.filter((p) => p.featured).map((p) => p.id)));
  const [selected, setSelected] = React.useState<Property | null>(null);
  const [deleteTarget, setDeleteTarget] = React.useState<Property | null>(null);

  const filtered = PROPERTIES.filter((p) => {
    const matchesQuery = p.name.toLowerCase().includes(query.toLowerCase()) || p.city.toLowerCase().includes(query.toLowerCase());
    const matchesType = typeFilter === "all" || p.type === typeFilter;
    return matchesQuery && matchesType;
  });

  const toggleSuspend = (id: string, name: string) => {
    setSuspended((prev) => {
      const next = new Set(prev);
      if (next.has(id)) {
        next.delete(id);
        toast.success(`${name} reactivated`);
      } else {
        next.add(id);
        toast.success(`${name} suspended from marketplace`);
      }
      return next;
    });
  };

  const toggleFeatured = (id: string, name: string) => {
    setFeatured((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      toast.success(next.has(id) ? `${name} is now featured` : `${name} removed from featured`);
      return next;
    });
  };

  return (
    <AdminPage title="Properties" description={`${PROPERTIES.length} properties across the marketplace`}>
      <div className="flex flex-col sm:flex-row gap-3 mb-6">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 size-4 text-muted-foreground" />
          <Input placeholder="Search by name or city..." className="pl-10" value={query} onChange={(e) => setQuery(e.target.value)} />
        </div>
        <Select value={typeFilter} onValueChange={setTypeFilter}>
          <SelectTrigger className="w-48"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All types</SelectItem>
            {Array.from(new Set(PROPERTIES.map((p) => p.type))).map((t) => (
              <SelectItem key={t} value={t} className="capitalize">{t}</SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Card className="py-0">
        <CardContent className="px-0 overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Property</TableHead>
                <TableHead>City</TableHead>
                <TableHead>Owner</TableHead>
                <TableHead>Rating</TableHead>
                <TableHead>Price</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Featured</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((p) => {
                const owner = PLATFORM_OWNERS.find((o) => o.id === p.ownerId);
                const isSuspended = suspended.has(p.id);
                return (
                  <TableRow key={p.id} className="cursor-pointer" onClick={() => setSelected(p)}>
                    <TableCell>
                      <div className="flex items-center gap-2.5">
                        <img src={p.images[0]} alt="" className="size-9 rounded-lg object-cover shrink-0" />
                        <span className="font-medium max-w-[180px] truncate">{p.name}</span>
                      </div>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">{p.city}</TableCell>
                    <TableCell className="text-sm">{owner?.name ?? "—"}</TableCell>
                    <TableCell className="text-sm flex items-center gap-1"><Star className="size-3 fill-accent text-accent" /> {p.rating}</TableCell>
                    <TableCell className="text-sm">{formatINR(p.basePrice, { compact: true })}</TableCell>
                    <TableCell>
                      <Badge variant={isSuspended ? "destructive" : p.status === "live" ? "success" : "warning"} className="capitalize">
                        {isSuspended ? "Suspended" : p.status === "live" ? "Active" : "Under review"}
                      </Badge>
                    </TableCell>
                    <TableCell onClick={(e) => e.stopPropagation()}>
                      <Switch checked={featured.has(p.id)} onCheckedChange={() => toggleFeatured(p.id, p.name)} />
                    </TableCell>
                    <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                      <Button variant="ghost" size="sm" onClick={() => setDeleteTarget(p)}><Trash2 className="size-3.5" /></Button>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <Sheet open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <SheetContent side="right" className="sm:max-w-md">
          {selected && (
            <>
              <SheetHeader><SheetTitle>{selected.name}</SheetTitle></SheetHeader>
              <div className="px-5 space-y-4 overflow-y-auto flex-1">
                <img src={selected.images[0]} alt="" className="w-full aspect-video rounded-xl object-cover" />
                <div className="flex items-center gap-2 flex-wrap">
                  <Badge variant={suspended.has(selected.id) ? "destructive" : "success"} className="capitalize">{suspended.has(selected.id) ? "Suspended" : "Active"}</Badge>
                  <Badge variant="outline" className="capitalize">{selected.type}</Badge>
                  {featured.has(selected.id) && <Badge variant="accent"><Sparkles className="size-3" /> Featured</Badge>}
                </div>
                <div className="text-sm text-muted-foreground flex items-center gap-1"><MapPin className="size-3.5" /> {selected.address}</div>
                <Separator />
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between"><span className="text-muted-foreground">Owner</span><span className="font-medium">{PLATFORM_OWNERS.find((o) => o.id === selected.ownerId)?.name}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Rating</span><span className="font-medium">{selected.rating} ({selected.reviewCount} reviews)</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Room types</span><span className="font-medium">{selected.rooms.length}</span></div>
                  <div className="flex justify-between"><span className="text-muted-foreground">Base price</span><span className="font-medium">{formatINR(selected.basePrice)}</span></div>
                </div>
                <Separator />
                <label className="flex items-center justify-between">
                  <span className="text-sm">Featured on homepage</span>
                  <Switch checked={featured.has(selected.id)} onCheckedChange={() => toggleFeatured(selected.id, selected.name)} />
                </label>
              </div>
              <div className="p-5 border-t border-border flex flex-wrap gap-2">
                <Button variant="outline" size="sm" asChild>
                  <Link to={`/property/${selected.slug}`} target="_blank"><ExternalLink className="size-3.5" /> View live listing</Link>
                </Button>
                <Button
                  variant={suspended.has(selected.id) ? "default" : "outline"}
                  size="sm"
                  onClick={() => toggleSuspend(selected.id, selected.name)}
                >
                  {suspended.has(selected.id) ? <CheckCircle2 className="size-3.5" /> : <Ban className="size-3.5" />}
                  {suspended.has(selected.id) ? "Reactivate" : "Suspend"}
                </Button>
              </div>
            </>
          )}
        </SheetContent>
      </Sheet>

      <Dialog open={!!deleteTarget} onOpenChange={(o) => !o && setDeleteTarget(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Delete {deleteTarget?.name}?</DialogTitle>
            <DialogDescription>This permanently removes the listing from the marketplace. This action can't be undone.</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setDeleteTarget(null)}>Cancel</Button>
            <Button variant="destructive" onClick={() => { toast.success(`${deleteTarget?.name} deleted`); setDeleteTarget(null); }}>Delete property</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminPage>
  );
}
