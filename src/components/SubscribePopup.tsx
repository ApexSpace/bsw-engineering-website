import { useState, useEffect } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { BookOpen, CheckCircle, Loader2 } from "lucide-react";

type State = "idle" | "loading" | "success";

export function SubscribePopup() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState("");
  const [state, setState] = useState<State>("idle");

  useEffect(() => {
    const timer = setTimeout(() => {
      setOpen(true);
    }, 1000);
    return () => clearTimeout(timer);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setState("loading");
    // Simulate API call
    setTimeout(() => {
      setState("success");
    }, 1800);
  };

  const handleOpenChange = (val: boolean) => {
    setOpen(val);
    if (!val) {
      // Reset after close animation
      setTimeout(() => {
        setState("idle");
        setEmail("");
      }, 300);
    }
  };

  return (
    <Dialog open={open} onOpenChange={(val) => { if (state !== "loading" && state !== "success") handleOpenChange(val); }}>
      <DialogContent
        className="w-[96vw] sm:max-w-md rounded-xl sm:rounded-xl"
        onInteractOutside={(e) => { if (state === "loading" || state === "success") e.preventDefault(); }}
        onEscapeKeyDown={(e) => { if (state === "loading" || state === "success") e.preventDefault(); }}
      >
        {state === "success" ? (
          <div className="flex flex-col items-center justify-center py-8 text-center gap-4">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center">
              <CheckCircle className="h-9 w-9 text-green-600" />
            </div>
            <DialogTitle className="text-2xl font-heading font-bold uppercase tracking-tight">
              Successfully Subscribed!
            </DialogTitle>
            <DialogDescription className="text-base">
              Thank you for subscribing. You'll receive the latest engineering and technology insights directly in your inbox.
            </DialogDescription>
            <Button
              onClick={() => handleOpenChange(false)}
              className="mt-2 font-heading uppercase tracking-widest bg-accent text-primary-foreground"
            >
              Done
            </Button>
          </div>
        ) : (
          <>
            <DialogHeader>
              <div className="mx-auto w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                <BookOpen className="h-6 w-6 text-primary" />
              </div>
              <DialogTitle className="text-center text-2xl font-heading font-bold uppercase tracking-tight">
                Subscribe to Insights
              </DialogTitle>
              <DialogDescription className="text-center text-base">
                Get the latest engineering and technology articles delivered to your inbox.
              </DialogDescription>
            </DialogHeader>
            <form className="flex flex-col gap-4 mt-4" onSubmit={handleSubmit}>
              <Input
                type="email"
                placeholder="Email Address"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="h-12"
                disabled={state === "loading"}
              />
              <Button
                type="submit"
                size="lg"
                className="w-full font-heading uppercase tracking-widest bg-accent text-primary-foreground"
                disabled={state === "loading"}
              >
                {state === "loading" ? (
                  <span className="flex items-center gap-2">
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Subscribing...
                  </span>
                ) : (
                  "Subscribe Now"
                )}
              </Button>
            </form>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
