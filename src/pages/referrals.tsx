import * as React from "react";
import { toast } from "sonner";
import { Gift, Copy, Share2, Users, IndianRupee, CheckCircle2, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { formatINR } from "@/lib/format";
import { Seo } from "@/components/common/seo";

const REFERRAL_CODE = "ANANYA500";

const REFERRALS = [
  { name: "Priya Nair", status: "completed" as const, reward: 500, date: "28 Jul 2026" },
  { name: "Rohan Mehta", status: "completed" as const, reward: 500, date: "15 Jul 2026" },
  { name: "Kavya Iyer", status: "pending" as const, reward: 500, date: "2 Aug 2026" },
  { name: "Arjun Reddy", status: "pending" as const, reward: 500, date: "4 Aug 2026" },
];

export default function ReferralsPage() {
  const totalEarned = REFERRALS.filter((r) => r.status === "completed").reduce((s, r) => s + r.reward, 0);

  const copyCode = () => {
    navigator.clipboard?.writeText(REFERRAL_CODE).catch(() => {});
    toast.success("Referral code copied");
  };

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-12">
      <Seo
        title="Refer a Friend"
        description="Invite friends to Raja Residency — they get ₹500 off their first booking, and you earn ₹500 in travel credit."
        path="/referrals"
      />
      <Badge variant="soft" className="mb-3"><Gift className="size-3" /> Invite friends</Badge>
      <h1 className="font-display text-3xl sm:text-4xl font-semibold">Give ₹500, get ₹500</h1>
      <p className="text-muted-foreground mt-3 max-w-lg">
        Share your referral code — your friend gets ₹500 off their first booking, and you earn
        ₹500 in travel credit once they complete their stay.
      </p>

      <Card className="mt-8">
        <CardContent className="px-6 py-6 flex flex-col sm:flex-row items-center gap-4">
          <div className="flex-1 w-full">
            <div className="text-xs text-muted-foreground mb-1.5">Your referral code</div>
            <div className="flex items-center gap-2">
              <Input value={REFERRAL_CODE} readOnly aria-label="Your referral code" className="font-mono font-semibold text-base" />
              <Button variant="outline" size="icon" onClick={copyCode} aria-label="Copy referral code"><Copy className="size-4" /></Button>
            </div>
          </div>
          <Button size="lg" className="w-full sm:w-auto" onClick={() => toast.success("Share sheet would open here")}>
            <Share2 className="size-4" /> Share invite
          </Button>
        </CardContent>
      </Card>

      <div className="grid sm:grid-cols-3 gap-4 mt-6">
        <Card className="py-4"><CardContent className="px-4 flex items-center gap-3">
          <div className="flex items-center justify-center size-10 rounded-xl bg-primary/10 text-primary"><Users className="size-5" /></div>
          <div><div className="text-xs text-muted-foreground">Friends invited</div><div className="font-display font-semibold text-lg">{REFERRALS.length}</div></div>
        </CardContent></Card>
        <Card className="py-4"><CardContent className="px-4 flex items-center gap-3">
          <div className="flex items-center justify-center size-10 rounded-xl bg-success/10 text-success"><CheckCircle2 className="size-5" /></div>
          <div><div className="text-xs text-muted-foreground">Completed</div><div className="font-display font-semibold text-lg">{REFERRALS.filter((r) => r.status === "completed").length}</div></div>
        </CardContent></Card>
        <Card className="py-4"><CardContent className="px-4 flex items-center gap-3">
          <div className="flex items-center justify-center size-10 rounded-xl bg-accent/15 text-accent"><IndianRupee className="size-5" /></div>
          <div><div className="text-xs text-muted-foreground">Total earned</div><div className="font-display font-semibold text-lg">{formatINR(totalEarned)}</div></div>
        </CardContent></Card>
      </div>

      <Card className="mt-6">
        <CardHeader><CardTitle>Referral history</CardTitle><CardDescription>Track your invites and rewards</CardDescription></CardHeader>
        <CardContent className="px-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Friend</TableHead>
                <TableHead>Date invited</TableHead>
                <TableHead>Reward</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {REFERRALS.map((r) => (
                <TableRow key={r.name}>
                  <TableCell className="font-medium">{r.name}</TableCell>
                  <TableCell className="text-muted-foreground">{r.date}</TableCell>
                  <TableCell>{formatINR(r.reward)}</TableCell>
                  <TableCell>
                    <Badge variant={r.status === "completed" ? "success" : "warning"} className="capitalize">
                      {r.status === "completed" ? <CheckCircle2 className="size-3" /> : <Clock className="size-3" />}
                      {r.status === "completed" ? "Credited" : "Awaiting first stay"}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
