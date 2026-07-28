import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Header />
      <main className="flex-1 flex items-center justify-center py-24">
        <div className="container text-center max-w-2xl">
          <p className="text-sm font-heading uppercase tracking-widest text-primary mb-4">404</p>
          <h1 className="text-4xl md:text-6xl font-heading font-bold uppercase tracking-tight mb-6">
            Page Not Found
          </h1>
          <div className="h-1 w-20 bg-primary mx-auto mb-8" />
          <p className="text-lg text-muted-foreground mb-10">
            The page you are looking for does not exist or may have been moved. Return home or contact our team for help.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild className="font-heading uppercase tracking-wide">
              <Link to="/">Back to Home</Link>
            </Button>
            <Button asChild variant="outline" className="font-heading uppercase tracking-wide">
              <Link to="/contact">Contact BSW</Link>
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
