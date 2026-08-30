"use client";

import { useState } from "react";
import Link from "next/link";
import { Trash2 } from "lucide-react";
import { toast } from "sonner";
import { PageBanner } from "@/components/PageBanner";
import { SiteShell } from "@/components/SiteShell";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { QuantityStepper } from "@/components/catalog/QuantityStepper";
import { CATALOG_BANNER_IMAGE, CATALOG_BASE_PATH } from "@/lib/catalog";
import { sendQuoteEmail } from "@/lib/email";
import { useQuoteCart } from "@/lib/quote-cart";

export function QuoteRequestView() {
  const { items, updateQuantity, updateNote, removeItem, clear } = useQuoteCart();
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (honeypot) return;

    if (items.length === 0) {
      toast.error("Add at least one product to your quote.");
      return;
    }

    if (!firstName.trim() || !lastName.trim() || !email.trim()) {
      toast.error("Please fill in your name and email.");
      return;
    }

    setSubmitting(true);
    try {
      await sendQuoteEmail({
        firstName: firstName.trim(),
        lastName: lastName.trim(),
        email: email.trim(),
        company: company.trim() || undefined,
        phone: phone.trim() || undefined,
        message: message.trim() || undefined,
        items: items.map((item) => ({
          slug: item.slug,
          name: item.name,
          partNo: item.partNo,
          href: item.href,
          quantity: item.quantity,
          note: item.note,
        })),
      });
      toast.success("Quote request sent. We will follow up shortly.");
      clear();
      setFirstName("");
      setLastName("");
      setEmail("");
      setCompany("");
      setPhone("");
      setMessage("");
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Unable to send your quote request.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SiteShell>
      <PageBanner
        title={<>Request a <span className="text-primary">Quote</span></>}
        description="Review the products in your quote cart and send your requirements to the BSW sales team."
        image={CATALOG_BANNER_IMAGE}
        breadcrumbs={[{ label: "Products", href: CATALOG_BASE_PATH }, { label: "Request a Quote" }]}
      />

      <section className="py-16 bg-background">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <div className="lg:col-span-7 space-y-4">
              <div className="flex items-center justify-between gap-4">
                <h2 className="text-2xl font-heading font-bold uppercase tracking-tight">Quote cart</h2>
                {items.length > 0 ? (
                  <Button type="button" variant="ghost" onClick={clear}>
                    Clear all
                  </Button>
                ) : null}
              </div>

              {items.length === 0 ? (
                <div className="border border-dashed border-border rounded-xl p-10 text-center">
                  <p className="text-muted-foreground mb-6">Your quote cart is empty.</p>
                  <Button asChild>
                    <Link href={CATALOG_BASE_PATH}>Browse products</Link>
                  </Button>
                </div>
              ) : (
                <ul className="space-y-4">
                  {items.map((item) => (
                    <li key={item.slug} className="border border-border rounded-xl p-5 bg-card space-y-4">
                      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                        <div>
                          {item.partNo ? (
                            <div className="text-xs font-heading font-bold tracking-widest uppercase text-primary mb-1">
                              {item.partNo}
                            </div>
                          ) : null}
                          <Link href={item.href} className="font-heading font-bold text-lg hover:text-primary">
                            {item.name}
                          </Link>
                          {item.description ? (
                            <p className="text-sm text-muted-foreground mt-1 line-clamp-2">{item.description}</p>
                          ) : null}
                        </div>
                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => removeItem(item.slug)}
                          aria-label={`Remove ${item.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </Button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-[auto_1fr] gap-4 items-end">
                        <div className="space-y-2">
                          <Label>Quantity</Label>
                          <QuantityStepper
                            value={item.quantity}
                            onChange={(value) => updateQuantity(item.slug, value)}
                          />
                        </div>
                        <div className="space-y-2">
                          <Label htmlFor={`note-${item.slug}`}>Line note</Label>
                          <Input
                            id={`note-${item.slug}`}
                            value={item.note || ""}
                            onChange={(event) => updateNote(item.slug, event.target.value)}
                            placeholder="Length, colour, spec..."
                          />
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            <div className="lg:col-span-5">
              <form className="bg-secondary/30 border border-border p-6 md:p-8 rounded-xl space-y-5" onSubmit={handleSubmit}>
                <div>
                  <h3 className="text-2xl font-heading font-bold uppercase tracking-tight mb-2">Your details</h3>
                  <p className="text-sm text-muted-foreground">
                    We will email a confirmation and the sales team will follow up with pricing.
                  </p>
                </div>

                <div className="hidden" aria-hidden="true">
                  <Label htmlFor="companyWebsite">Website</Label>
                  <Input
                    id="companyWebsite"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(event) => setHoneypot(event.target.value)}
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="firstName">First name</Label>
                    <Input
                      id="firstName"
                      value={firstName}
                      onChange={(event) => setFirstName(event.target.value)}
                      className="bg-background"
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="lastName">Last name</Label>
                    <Input
                      id="lastName"
                      value={lastName}
                      onChange={(event) => setLastName(event.target.value)}
                      className="bg-background"
                      required
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    className="bg-background"
                    required
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label htmlFor="company">Company</Label>
                    <Input
                      id="company"
                      value={company}
                      onChange={(event) => setCompany(event.target.value)}
                      className="bg-background"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone</Label>
                    <Input
                      id="phone"
                      value={phone}
                      onChange={(event) => setPhone(event.target.value)}
                      className="bg-background"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="message">Project notes</Label>
                  <Textarea
                    id="message"
                    value={message}
                    onChange={(event) => setMessage(event.target.value)}
                    className="min-h-[120px] bg-background"
                    placeholder="Site, standards, delivery location..."
                  />
                </div>

                <Button
                  type="submit"
                  disabled={submitting || items.length === 0}
                  className="w-full font-heading tracking-wide uppercase py-6"
                >
                  {submitting ? "Sending..." : "Submit quote request"}
                </Button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
