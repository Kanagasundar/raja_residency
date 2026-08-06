import * as React from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import {
  Hotel,
  Trees,
  Home,
  Building2,
  Landmark,
  Warehouse,
  Tent,
  DoorOpen,
  Upload,
  Landmark as BankIcon,
  FileText,
  IdCard,
  CheckCircle2,
  ArrowLeft,
  ArrowRight,
  PartyPopper,
  ClipboardCheck,
  ShieldCheck,
} from "lucide-react";
import { OnboardingStepper } from "@/components/onboarding/onboarding-stepper";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import type { PropertyType } from "@/types";
import { cn } from "@/lib/utils";

const STEPS = ["Business info", "Property info", "Documents", "Review", "Submitted"];

const TYPES: { type: PropertyType; label: string; icon: typeof Hotel }[] = [
  { type: "hotel", label: "Hotel", icon: Hotel },
  { type: "resort", label: "Resort", icon: Trees },
  { type: "villa", label: "Villa", icon: Home },
  { type: "homestay", label: "Homestay", icon: Building2 },
  { type: "heritage", label: "Heritage", icon: Landmark },
  { type: "farm-stay", label: "Farm Stay", icon: Warehouse },
  { type: "hostel", label: "Hostel", icon: Tent },
  { type: "apartment", label: "Apartment", icon: DoorOpen },
];

interface FormState {
  ownerName: string;
  businessName: string;
  email: string;
  phone: string;
  propertyName: string;
  propertyType: PropertyType;
  city: string;
  address: string;
  roomCount: string;
  description: string;
  bankAccount: string;
  ifsc: string;
  gstin: string;
  kycUploaded: boolean;
  panUploaded: boolean;
  photosUploaded: boolean;
}

const INITIAL: FormState = {
  ownerName: "",
  businessName: "",
  email: "",
  phone: "",
  propertyName: "",
  propertyType: "hotel",
  city: "",
  address: "",
  roomCount: "",
  description: "",
  bankAccount: "",
  ifsc: "",
  gstin: "",
  kycUploaded: false,
  panUploaded: false,
  photosUploaded: false,
};

export default function PartnerOnboardingPage() {
  const [step, setStep] = React.useState(0);
  const [form, setForm] = React.useState<FormState>(INITIAL);

  const update = <K extends keyof FormState>(key: K, value: FormState[K]) => setForm((f) => ({ ...f, [key]: value }));

  const canContinue = () => {
    if (step === 0) return form.ownerName && form.businessName && form.email && form.phone;
    if (step === 1) return form.propertyName && form.city && form.address && form.roomCount;
    if (step === 2) return form.bankAccount && form.gstin && form.kycUploaded;
    return true;
  };

  const next = () => setStep((s) => Math.min(s + 1, STEPS.length - 1));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const submit = () => {
    toast.success("Application submitted for review");
    setStep(4);
  };

  if (step === 4) {
    return (
      <div className="mx-auto max-w-2xl px-4 sm:px-6 lg:px-8 py-24 text-center">
        <div className="flex items-center justify-center size-16 rounded-full bg-success/10 text-success mx-auto mb-6">
          <PartyPopper className="size-8" />
        </div>
        <h1 className="font-display text-3xl font-semibold">Application submitted!</h1>
        <p className="text-muted-foreground mt-3 max-w-md mx-auto">
          Thanks {form.ownerName.split(" ")[0] || "there"} — <span className="font-medium text-foreground">{form.propertyName}</span> has
          been received and is now in our verification queue. Our team typically completes
          document and property review within 24-48 hours.
        </p>

        <Card className="text-left mt-8">
          <CardHeader><CardTitle className="text-base flex items-center gap-2"><ClipboardCheck className="size-4 text-primary" /> What happens next</CardTitle></CardHeader>
          <CardContent className="space-y-3 text-sm">
            <StatusRow done label="Application received" />
            <StatusRow label="Document & property verification (24-48 hrs)" />
            <StatusRow label="Listing goes live on Raja Residency" />
          </CardContent>
        </Card>

        <div className="flex items-center justify-center gap-3 mt-8">
          <Button variant="outline" asChild><Link to="/">Back to home</Link></Button>
          <Button asChild><Link to="/owner/dashboard">Preview owner dashboard</Link></Button>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-10">
      <div className="text-center mb-8">
        <Badge variant="soft" className="mb-3"><ShieldCheck className="size-3" /> Partner onboarding</Badge>
        <h1 className="font-display text-2xl sm:text-3xl font-semibold">List your property on Raja Residency</h1>
      </div>

      <div className="mb-10"><OnboardingStepper steps={STEPS.slice(0, 4)} current={step} /></div>

      {step === 0 && (
        <Card>
          <CardHeader><CardTitle>Business information</CardTitle><CardDescription>Tell us who you are</CardDescription></CardHeader>
          <CardContent className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5"><Label htmlFor="ownerName">Your full name</Label><Input id="ownerName" value={form.ownerName} onChange={(e) => update("ownerName", e.target.value)} placeholder="e.g. Rohan Mehta" /></div>
              <div className="space-y-1.5"><Label htmlFor="businessName">Business name</Label><Input id="businessName" value={form.businessName} onChange={(e) => update("businessName", e.target.value)} placeholder="e.g. Mehta Hospitality Group" /></div>
              <div className="space-y-1.5"><Label htmlFor="email">Email address</Label><Input id="email" type="email" value={form.email} onChange={(e) => update("email", e.target.value)} placeholder="you@example.com" /></div>
              <div className="space-y-1.5"><Label htmlFor="phone">Phone number</Label><Input id="phone" value={form.phone} onChange={(e) => update("phone", e.target.value)} placeholder="+91 98765 43210" /></div>
            </div>
          </CardContent>
        </Card>
      )}

      {step === 1 && (
        <Card>
          <CardHeader><CardTitle>Property information</CardTitle><CardDescription>Tell us about the property you're listing</CardDescription></CardHeader>
          <CardContent className="space-y-5">
            <div>
              <Label className="mb-2 block">Property type</Label>
              <div className="grid grid-cols-4 gap-2">
                {TYPES.map((t) => (
                  <button
                    key={t.type}
                    type="button"
                    onClick={() => update("propertyType", t.type)}
                    className={cn(
                      "flex flex-col items-center gap-1.5 rounded-xl border px-2 py-3 text-xs font-medium transition-colors",
                      form.propertyType === t.type ? "border-primary bg-primary/10 text-primary" : "border-border hover:bg-secondary/60"
                    )}
                  >
                    <t.icon className="size-4" />
                    {t.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-1.5"><Label htmlFor="propertyName">Property name</Label><Input id="propertyName" value={form.propertyName} onChange={(e) => update("propertyName", e.target.value)} placeholder="e.g. Sunset Bay Resort" /></div>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5"><Label htmlFor="city">City</Label><Input id="city" value={form.city} onChange={(e) => update("city", e.target.value)} placeholder="e.g. Goa" /></div>
              <div className="space-y-1.5"><Label htmlFor="roomCount">Number of rooms</Label><Input id="roomCount" type="number" value={form.roomCount} onChange={(e) => update("roomCount", e.target.value)} placeholder="e.g. 12" /></div>
            </div>
            <div className="space-y-1.5"><Label htmlFor="address">Full address</Label><Input id="address" value={form.address} onChange={(e) => update("address", e.target.value)} placeholder="Street, landmark, pin code" /></div>
            <div className="space-y-1.5"><Label htmlFor="description">Description (optional)</Label><Textarea id="description" rows={3} value={form.description} onChange={(e) => update("description", e.target.value)} placeholder="What makes this property special?" /></div>
          </CardContent>
        </Card>
      )}

      {step === 2 && (
        <div className="space-y-5">
          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2"><BankIcon className="size-4" /> Bank details</CardTitle><CardDescription>For receiving payouts — securely encrypted</CardDescription></CardHeader>
            <CardContent className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5"><Label htmlFor="bankAccount">Bank account number</Label><Input id="bankAccount" value={form.bankAccount} onChange={(e) => update("bankAccount", e.target.value)} placeholder="•••• •••• 4821" /></div>
              <div className="space-y-1.5"><Label htmlFor="ifsc">IFSC code</Label><Input id="ifsc" value={form.ifsc} onChange={(e) => update("ifsc", e.target.value)} placeholder="e.g. HDFC0001234" /></div>
            </CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2"><FileText className="size-4" /> GST details</CardTitle></CardHeader>
            <CardContent className="space-y-1.5"><Label htmlFor="gstin">GSTIN</Label><Input id="gstin" value={form.gstin} onChange={(e) => update("gstin", e.target.value)} placeholder="27ABCDE1234F1Z5" /></CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle className="flex items-center gap-2"><IdCard className="size-4" /> KYC & documents</CardTitle><CardDescription>Upload proof of identity and property ownership</CardDescription></CardHeader>
            <CardContent className="grid sm:grid-cols-3 gap-3">
              <UploadTile label="ID proof (PAN/Aadhaar)" done={form.kycUploaded} onClick={() => update("kycUploaded", true)} />
              <UploadTile label="Ownership proof" done={form.panUploaded} onClick={() => update("panUploaded", true)} />
              <UploadTile label="Property photos" done={form.photosUploaded} onClick={() => update("photosUploaded", true)} />
            </CardContent>
          </Card>
        </div>
      )}

      {step === 3 && (
        <Card>
          <CardHeader><CardTitle>Review your application</CardTitle><CardDescription>Double-check before submitting for verification</CardDescription></CardHeader>
          <CardContent className="space-y-5">
            <ReviewSection title="Business">
              <ReviewRow label="Owner name" value={form.ownerName} />
              <ReviewRow label="Business name" value={form.businessName} />
              <ReviewRow label="Email" value={form.email} />
              <ReviewRow label="Phone" value={form.phone} />
            </ReviewSection>
            <Separator />
            <ReviewSection title="Property">
              <ReviewRow label="Name" value={form.propertyName} />
              <ReviewRow label="Type" value={TYPES.find((t) => t.type === form.propertyType)?.label ?? ""} />
              <ReviewRow label="City" value={form.city} />
              <ReviewRow label="Rooms" value={form.roomCount} />
              <ReviewRow label="Address" value={form.address} />
            </ReviewSection>
            <Separator />
            <ReviewSection title="Documents">
              <ReviewRow label="Bank account" value={form.bankAccount ? "Added" : "—"} />
              <ReviewRow label="GSTIN" value={form.gstin || "—"} />
              <ReviewRow label="KYC documents" value={[form.kycUploaded, form.panUploaded, form.photosUploaded].filter(Boolean).length + " / 3 uploaded"} />
            </ReviewSection>
            <div className="rounded-xl bg-secondary/50 p-4 flex items-start gap-2.5 text-sm text-muted-foreground">
              <ClipboardCheck className="size-4 shrink-0 mt-0.5" />
              Once submitted, your property enters our verification queue — our team reviews
              documents and photos, typically within 24-48 hours, before it goes live in search.
            </div>
          </CardContent>
        </Card>
      )}

      <div className="flex items-center justify-between mt-6">
        <Button variant="outline" onClick={back} disabled={step === 0}>
          <ArrowLeft className="size-4" /> Back
        </Button>
        {step < 3 ? (
          <Button onClick={next} disabled={!canContinue()}>Continue <ArrowRight className="size-4" /></Button>
        ) : (
          <Button onClick={submit}><CheckCircle2 className="size-4" /> Submit application</Button>
        )}
      </div>
    </div>
  );
}

function UploadTile({ label, done, onClick }: { label: string; done: boolean; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed p-5 text-center transition-colors",
        done ? "border-success/50 bg-success/5 text-success" : "border-border text-muted-foreground hover:border-primary/40 hover:text-primary"
      )}
    >
      {done ? <CheckCircle2 className="size-5" /> : <Upload className="size-5" />}
      <span className="text-xs font-medium">{done ? "Uploaded" : label}</span>
    </button>
  );
}

function ReviewSection({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="text-xs font-semibold text-muted-foreground uppercase tracking-wide mb-2">{title}</div>
      <div className="space-y-1.5">{children}</div>
    </div>
  );
}

function ReviewRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className="font-medium text-right max-w-xs truncate">{value || "—"}</span>
    </div>
  );
}

function StatusRow({ label, done }: { label: string; done?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <span className={cn("flex items-center justify-center size-5 rounded-full shrink-0", done ? "bg-success text-success-foreground" : "bg-secondary text-muted-foreground")}>
        {done ? <CheckCircle2 className="size-3.5" /> : <span className="size-1.5 rounded-full bg-current" />}
      </span>
      <span className={done ? "text-foreground" : "text-muted-foreground"}>{label}</span>
    </div>
  );
}
