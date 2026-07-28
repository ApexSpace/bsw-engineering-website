import { Link } from "react-router-dom";
import { Mail, Phone, MapPin } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-secondary text-secondary-foreground pt-12 border-t border-border">
      <div className="container grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8 mb-8">
        {/* Brand */}
        <div className="lg:col-span-2 space-y-4">
          <img
            src="/assets/logo/bsw-logo.png"
            alt="BSW Engineering Logo"
            className="h-10 w-auto object-contain"
          />
          <p className="text-sm text-muted-foreground max-w-xs">
            BSW Australia is a leading supplier of industrial services and technologies. For nearly 10 years we have been serving all types of manufacturers, electrical contractors, system integrators and electrical wholesale clients with premium products from leading brands.
          </p>
          <ul className="space-y-3 text-sm text-muted-foreground pt-2">
            <li className="flex items-center gap-2">
              <MapPin className="h-4 w-4 text-primary shrink-0" />
              <span>Sydney, Australia</span>
            </li>
            <li className="flex items-center gap-2">
              <Phone className="h-4 w-4 text-primary shrink-0" />
              <span>+61 458419786</span>
            </li>
            <li className="flex items-center gap-2">
              <Mail className="h-4 w-4 text-primary shrink-0" />
              <span>sales@bswengineering.com</span>
            </li>
          </ul>
        </div>

        {/* Engineering Solutions */}
        <div>
          <h4 className="font-heading text-base font-bold uppercase tracking-widest mb-4 text-foreground">Engineering Solutions</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/engineering" className="hover:text-primary transition-colors">Division Overview</Link></li>
            <li><Link to="/products" className="hover:text-primary transition-colors">All Products</Link></li>
            <li><Link to="/engineering/pressure-vessels" className="hover:text-primary transition-colors">Pressure Vessels</Link></li>
            <li><Link to="/engineering/storage-tanks" className="hover:text-primary transition-colors">Storage Tanks</Link></li>
            <li><Link to="/engineering/conveyor-systems" className="hover:text-primary transition-colors">Conveyor Systems</Link></li>
            <li><Link to="/engineering/structural-steel" className="hover:text-primary transition-colors">Structural Steel</Link></li>
            <li><Link to="/engineering/services" className="hover:text-primary transition-colors">Engineering Services</Link></li>
          </ul>
        </div>

        {/* Technology Solutions */}
        <div>
          <h4 className="font-heading text-base font-bold uppercase tracking-widest mb-4 text-foreground">Technology Solutions</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/technology" className="hover:text-primary transition-colors">Division Overview</Link></li>
            <li><Link to="/technology/web-development" className="hover:text-primary transition-colors">Web Development</Link></li>
            <li><Link to="/technology/software-qa" className="hover:text-primary transition-colors">Software Quality Insure</Link></li>
            <li><Link to="/technology/content-writing" className="hover:text-primary transition-colors">Content Writing</Link></li>
            <li><Link to="/technology/seo" className="hover:text-primary transition-colors">S.E.O</Link></li>
            <li><Link to="/technology/graphic-designing" className="hover:text-primary transition-colors">Graphic Designing</Link></li>
            <li><Link to="/technology/app-development" className="hover:text-primary transition-colors">App Development</Link></li>
            <li><Link to="/technology/services" className="hover:text-primary transition-colors">All Services</Link></li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h4 className="font-heading text-base font-bold uppercase tracking-widest mb-4 text-foreground">Company</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/about" className="hover:text-primary transition-colors">About BSW</Link></li>
            <li><Link to="/industries" className="hover:text-primary transition-colors">Industries</Link></li>
            <li><Link to="/case-studies" className="hover:text-primary transition-colors">Case Studies</Link></li>
            <li><Link to="/resources" className="hover:text-primary transition-colors">Resources</Link></li>
            <li><Link to="/testimonials" className="hover:text-primary transition-colors">Testimonials</Link></li>
          </ul>
        </div>

        {/* Important */}
        <div>
          <h4 className="font-heading text-base font-bold uppercase tracking-widest mb-4 text-foreground">Important</h4>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li><Link to="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
            <li><Link to="/certifications" className="hover:text-primary transition-colors">Certifications</Link></li>
            <li><Link to="/privacy-policy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
            <li><Link to="/terms-of-service" className="hover:text-primary transition-colors">Terms of Service</Link></li>
          </ul>
        </div>
      </div>

      <div className="border-t border-border">
        <div className="container py-6 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} BSW Engineering. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
