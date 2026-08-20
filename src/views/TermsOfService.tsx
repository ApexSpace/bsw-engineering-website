import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageBanner } from "@/components/PageBanner";

const sections = [
  {
    title: "Website Use",
    body: "By accessing this website you agree to use it for lawful purposes only and not to interfere with its operation, security, or content integrity.",
  },
  {
    title: "Information Accuracy",
    body: "Website content is provided for general information about BSW Engineering products and services. Specifications, timelines, and commercial terms are confirmed only in formal quotations or contracts.",
  },
  {
    title: "Intellectual Property",
    body: "All branding, copy, imagery, and design elements on this site remain the property of BSW Engineering or their respective owners and may not be reused without permission.",
  },
  {
    title: "Third-Party Links",
    body: "Links to external sites may be provided for convenience. BSW Engineering is not responsible for the content, policies, or practices of third-party websites.",
  },
  {
    title: "Limitation of Liability",
    body: "To the fullest extent permitted by law, BSW Engineering is not liable for damages arising from use of, or inability to use, this website or reliance on its general content.",
  },
  {
    title: "Changes",
    body: "We may update these terms from time to time. Continued use of the website after updates constitutes acceptance of the revised terms.",
  },
  {
    title: "Contact",
    body: "Questions about these terms can be sent to sales@bswengineering.com.",
  },
];

export default function TermsOfService() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <PageBanner
          title={<>Terms of <span className="text-primary">Service</span></>}
          description="Terms governing use of the BSW Engineering website and related informational materials."
          image="/assets/0fbe2976-ce91-4ed5-a7be-1a63a7da5968.png"
          breadcrumbs={[{ label: "Terms of Service" }]}
        />

        <section className="py-20">
          <div className="container max-w-3xl space-y-10">
            {sections.map((section) => (
              <div key={section.title}>
                <h2 className="text-2xl font-heading font-bold uppercase tracking-tight mb-3">
                  {section.title}
                </h2>
                <div className="h-1 w-12 bg-primary mb-4" />
                <p className="text-muted-foreground leading-relaxed">{section.body}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
