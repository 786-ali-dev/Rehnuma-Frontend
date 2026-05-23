import { useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, Plus, Shield, User, Settings as SettingsIcon, Lock } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from "@/components/ui/dialog";

function maskValue(val: string) {
  if (val.length <= 2) return val;
  return val[0] + "·".repeat(Math.min(val.length - 2, 8)) + val[val.length - 1];
}

export default function Settings() {
  const [cnic, setCnic] = useState(() => {
    try { const s = localStorage.getItem("vault_cnic"); return s ? atob(s) : ""; } catch { return ""; }
  });
  const [newCnic, setNewCnic] = useState("");
  const [cnicDialogOpen, setCnicDialogOpen] = useState(false);

  const saveCnic = () => {
    localStorage.setItem("vault_cnic", btoa(newCnic));
    setCnic(newCnic);
    setNewCnic("");
    setCnicDialogOpen(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">

      {/* Header */}
      <header className="h-14 border-b border-border bg-card flex items-center justify-between px-5 sticky top-0 z-20 backdrop-blur supports-[backdrop-filter]:bg-card/90">
        <div className="flex items-center gap-4">
          <Link href="/session" data-testid="settings-back">
            <button className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors">
              <ArrowLeft className="w-4 h-4" />
              Session
            </button>
          </Link>
          <div className="h-4 w-px bg-border" />
          <div className="flex items-center gap-2">
            <img src="/logo-transparent.png" alt="" className="w-5 h-5 object-contain" />
            <span className="text-sm font-semibold">Rehnuma</span>
          </div>
        </div>
        <h1 className="text-sm font-semibold text-foreground absolute left-1/2 -translate-x-1/2">Settings</h1>
      </header>

      <main className="max-w-2xl mx-auto px-5 py-10 space-y-6">

        <div className="space-y-1 mb-8">
          <h2 className="text-2xl font-bold tracking-tight">Settings</h2>
          <p className="text-muted-foreground text-sm">Manage your language, identity, and vault preferences.</p>
        </div>

        {/* Profile */}
        <Card className="shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-base flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-primary/10 flex items-center justify-center">
                <User className="w-3.5 h-3.5 text-primary" />
              </div>
              Profile
            </CardTitle>
            <CardDescription>Language and persona preferences.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-5">
            <div className="space-y-2.5">
              <Label className="text-sm font-medium">Preferred Language</Label>
              <RadioGroup defaultValue="ur" className="grid grid-cols-2 gap-2">
                {[
                  { value: "ur", label: "اردو", sub: "Urdu", urdu: true },
                  { value: "en", label: "English", sub: "English", urdu: false },
                ].map(opt => (
                  <label
                    key={opt.value}
                    htmlFor={`lang-${opt.value}`}
                    className="flex items-center gap-3 p-3 rounded-lg border border-border cursor-pointer hover:bg-secondary transition-colors has-[:checked]:border-primary has-[:checked]:bg-primary/5"
                  >
                    <RadioGroupItem value={opt.value} id={`lang-${opt.value}`} />
                    <div>
                      <p className={`text-sm font-medium ${opt.urdu ? "font-urdu" : ""}`}>{opt.label}</p>
                      <p className="text-xs text-muted-foreground">{opt.sub}</p>
                    </div>
                  </label>
                ))}
              </RadioGroup>
            </div>
          </CardContent>
        </Card>

        {/* PII Vault */}
        <Card className="shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-base flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-amber-50 border border-amber-100 flex items-center justify-center">
                <Shield className="w-3.5 h-3.5 text-amber-600" />
              </div>
              PII Vault
            </CardTitle>
            <CardDescription>
              Stored locally in your browser. Never transmitted except directly to government portals during a live session.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {/* CNIC row */}
            <div className="flex items-center justify-between p-3.5 bg-secondary/40 rounded-xl border border-border">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-card border border-border flex items-center justify-center shrink-0">
                  <Lock className="w-3.5 h-3.5 text-muted-foreground" />
                </div>
                <div>
                  <p className="text-sm font-medium">CNIC Number</p>
                  <p className="text-xs text-muted-foreground font-mono mt-0.5">
                    {cnic ? maskValue(cnic) : <span className="italic">Not configured</span>}
                  </p>
                </div>
              </div>
              <Dialog open={cnicDialogOpen} onOpenChange={setCnicDialogOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm" className="text-xs h-8">
                    <Plus className="w-3 h-3 mr-1" />
                    {cnic ? "Update" : "Add"}
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-sm">
                  <DialogHeader>
                    <DialogTitle className="flex items-center gap-2">
                      <Shield className="w-4 h-4 text-amber-500" /> Save CNIC to Vault
                    </DialogTitle>
                  </DialogHeader>
                  <p className="text-sm text-muted-foreground">
                    Stored in your browser only. Rehnuma uses it to auto-fill government forms.
                  </p>
                  <div className="py-2">
                    <Input
                      placeholder="e.g. 12345-1234567-1"
                      value={newCnic}
                      onChange={e => setNewCnic(e.target.value)}
                      className="font-mono"
                    />
                  </div>
                  <DialogFooter>
                    <Button onClick={saveCnic} disabled={!newCnic} className="w-full">
                      Save to Vault
                    </Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
            <p className="text-[11px] text-muted-foreground/70 leading-relaxed">
              Your CNIC is encoded locally. It is never sent to Rehnuma's servers — only directly to official government portals (bisp.gov.pk, nadra.gov.pk, fbr.gov.pk) during an active Agent session.
            </p>
          </CardContent>
        </Card>

        {/* Advanced */}
        <Card className="shadow-sm">
          <CardHeader className="pb-4">
            <CardTitle className="text-base flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-secondary flex items-center justify-center">
                <SettingsIcon className="w-3.5 h-3.5 text-muted-foreground" />
              </div>
              Advanced
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Backend URL, session config, and developer options will appear here.</p>
          </CardContent>
        </Card>

      </main>
    </div>
  );
}
