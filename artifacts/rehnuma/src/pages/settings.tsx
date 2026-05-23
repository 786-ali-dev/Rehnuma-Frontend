import { useState } from "react";
import { Link } from "wouter";
import { ArrowLeft, Plus, Shield, User, Settings as SettingsIcon } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogTrigger } from "@/components/ui/dialog";

function maskValue(val: string) {
  if (val.length <= 2) return val;
  return val[0] + '*'.repeat(val.length - 2) + val[val.length - 1];
}

export default function Settings() {
  const [cnic, setCnic] = useState(() => {
    try {
      const stored = localStorage.getItem('vault_cnic');
      return stored ? atob(stored) : '';
    } catch { return ''; }
  });
  const [newCnic, setNewCnic] = useState("");
  const [cnicDialogOpen, setCnicDialogOpen] = useState(false);

  const saveCnic = () => {
    localStorage.setItem('vault_cnic', btoa(newCnic));
    setCnic(newCnic);
    setNewCnic("");
    setCnicDialogOpen(false);
  };

  return (
    <div className="min-h-screen bg-background text-foreground pb-20">
      <header className="h-14 border-b border-border bg-card/50 flex items-center px-4 sticky top-0 z-10 backdrop-blur">
        <Link href="/session" className="flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="w-5 h-5" />
          <span>Back to Session</span>
        </Link>
      </header>

      <main className="max-w-3xl mx-auto p-4 sm:p-6 space-y-8 mt-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Settings</h1>
          <p className="text-muted-foreground mt-1">Manage your preferences and secure information.</p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><User className="w-5 h-5 text-primary" /> Profile</CardTitle>
            <CardDescription>Your personal details and language preferences.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="space-y-2">
              <Label>Preferred Language</Label>
              <RadioGroup defaultValue="ur" className="flex flex-col space-y-1">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="ur" id="lang-ur" />
                  <Label htmlFor="lang-ur" className="font-urdu text-lg">اردو (Urdu)</Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="en" id="lang-en" />
                  <Label htmlFor="lang-en">English</Label>
                </div>
              </RadioGroup>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><Shield className="w-5 h-5 text-amber-500" /> PII Vault</CardTitle>
            <CardDescription>Securely store your information for Rehnuma to use during sessions. Data is kept local.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-muted/50 rounded-lg border border-border">
              <div>
                <p className="font-medium text-sm">CNIC Number</p>
                <p className="text-xs text-muted-foreground font-mono mt-0.5">
                  {cnic ? maskValue(cnic) : "Not configured"}
                </p>
              </div>
              <Dialog open={cnicDialogOpen} onOpenChange={setCnicDialogOpen}>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm">
                    {cnic ? "Update" : "Add"}
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Add CNIC</DialogTitle>
                  </DialogHeader>
                  <div className="py-4">
                    <Input 
                      placeholder="e.g. 12345-1234567-1" 
                      value={newCnic}
                      onChange={e => setNewCnic(e.target.value)}
                    />
                  </div>
                  <DialogFooter>
                    <Button onClick={saveCnic} disabled={!newCnic}>Save to Vault</Button>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2"><SettingsIcon className="w-5 h-5 text-muted-foreground" /> Advanced</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">Additional configuration options can be added here.</p>
          </CardContent>
        </Card>

      </main>
    </div>
  );
}
