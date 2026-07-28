import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { PageBanner } from "@/components/PageBanner";

const sections = [
  {
    title: "Information We Collect",
    body: "We may collect personal and business contact details you submit through forms on this website, including name, email address, phone number, company name, and project enquiry details.",
  },
  {
    title: "How We Use Information",
    body: "Information is used to respond to enquiries, prepare proposals, improve our website experience, and communicate about services relevant to your request.",
  },
  {
    title: "Data Sharing",
    body: "We do not sell personal information. Data may be shared with trusted service providers who help us operate the website or deliver communications, solely for those purposes.",
  },
  {
    title: "Data Security",
    body: "We apply reasonable administrative and technical safeguards to protect information submitted through our channels. No method of transmission over the internet is fully secure.",
  },
  {
    title: "Your Choices",
    body: "You may request access, correction, or deletion of personal information we hold about you by contacting sales@bswengineering.com.",
  },
  {
    title: "Contact",
    body: "For privacy-related questions, contact BSW Engineering at sales@bswengineering.com or +61 458419786.",
  },
];

export default function PrivacyPolicy() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main>
        <PageBanner
          title={<>Privacy <span className="text-primary">Policy</span></>}
          description="How BSW Engineering collects, uses, and protects information shared through our website and business communications."
          image="/assets/0fbe2976-ce91-4ed5-a7be-1a63a7da5968.png"
          breadcrumbs={[{ label: "Privacy Policy" }]}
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
