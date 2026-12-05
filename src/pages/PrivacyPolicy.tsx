
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  ShieldCheck,
  Mail,
  Database,
  Lock,
  UserCheck,
  FileText,
  CheckCircle2,
  Lightbulb,
  DraftingCompass,
  Layers,
  Eye,
  Globe2,
  BriefcaseBusiness,
  ClipboardList,
} from "lucide-react";

const PrivacyPolicy: React.FC = () => {
  const lastUpdated = "December 5, 2026";
  const contactEmail = "mohammedharis2805@gmail.com";

  return (
    <main className="h2c-privacy min-h-screen overflow-hidden bg-[#F8F9FA] text-[#101211] antialiased selection:bg-[#50DC7D]/30">

      {/* HERO */}
      <header className="relative overflow-hidden border-b border-black/[0.08] bg-white">
        <div className="pointer-events-none absolute inset-0 opacity-50">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:44px_44px]" />
        </div>

        <div className="relative mx-auto w-full max-w-[1480px] px-5 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-32 lg:px-14 lg:pb-24 lg:pt-36 xl:px-20">

          <Link
            to="/"
            className="mb-12 inline-flex items-center gap-2 text-xs font-semibold text-neutral-500 transition-colors hover:text-[#26964B]"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to home
          </Link>

          <div className="grid items-end gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-8">

              <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-black/[0.08] bg-white px-4 py-2.5">
                <span className="h-2 w-2 rounded-full bg-[#50DC7D]" />
                <span className="font-mono text-[9px] font-medium uppercase tracking-[0.17em] text-neutral-600">
                  Studio / Privacy
                </span>
              </div>

              <h1 className="max-w-5xl font-display text-[clamp(3.2rem,7.5vw,7rem)] font-bold leading-[0.94] tracking-[-0.075em]">
                Privacy
                <br />
                <span className="text-neutral-400">by principle.</span>
              </h1>

              <p className="mt-7 max-w-2xl text-sm leading-7 text-neutral-600 sm:text-base sm:leading-8">
                Good collaboration begins with trust. We respect the
                information you share with us and aim to handle it
                responsibly throughout our conversations, design
                enquiries and project engagements.
              </p>

              <p className="mt-6 font-mono text-[9px] uppercase tracking-[0.14em] text-neutral-400 sm:text-[10px]">
                Last updated: {lastUpdated}
              </p>
            </div>

            <div className="hidden border-l border-black/[0.09] pl-7 lg:col-span-4 lg:block lg:pb-2">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl border border-black/[0.08] bg-[#F8F9FA]">
                <ShieldCheck className="h-5 w-5 text-neutral-700" />
              </div>

              <p className="max-w-xs text-sm leading-7 text-neutral-500">
                Clear information about what you share, why it may be
                needed and how you can contact us about your data.
              </p>

              <a
                href={`mailto:${contactEmail}`}
                className="mt-6 inline-flex items-center gap-2 text-xs font-semibold text-neutral-800 transition-colors hover:text-[#26964B]"
              >
                Contact about privacy
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="mt-14 flex flex-col gap-3 border-t border-black/[0.08] pt-5 sm:mt-20 sm:flex-row sm:items-center sm:justify-between">
            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-neutral-400">
              Haris Design Studio
            </span>

            <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-neutral-400">
              Privacy / Trust / Transparency
            </span>
          </div>
        </div>
      </header>

      {/* OVERVIEW */}
      <section className="border-b border-black/[0.08] bg-[#F8F9FA]">
        <div className="mx-auto grid w-full max-w-[1480px] grid-cols-1 px-5 sm:grid-cols-2 sm:px-8 lg:grid-cols-3 lg:px-14 xl:px-20">

          <OverviewItem
            icon={<ShieldCheck className="h-5 w-5" />}
            title="Responsible handling"
            description="We aim to collect information that is relevant to responding to enquiries and carrying out requested work."
          />

          <OverviewItem
            icon={<Lock className="h-5 w-5" />}
            title="Respect for your information"
            description="We do not sell, rent or trade personal information submitted directly to us."
          />

          <OverviewItem
            icon={<UserCheck className="h-5 w-5" />}
            title="Your choices"
            description="You can contact us with questions or requests about personal information you have shared."
            last
          />
        </div>
      </section>

      {/* MARQUEE */}
      <section className="overflow-hidden bg-[#101211] py-4">
        <div className="flex w-max animate-privacy-marquee items-center gap-8 whitespace-nowrap">
          {Array.from({ length: 6 }).map((_, index) => (
            <React.Fragment key={index}>
              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/65">
                Thoughtful collaboration
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#50DC7D]" />

              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/65">
                Responsible information handling
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#50DC7D]" />

              <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-white/65">
                Trust through transparency
              </span>
              <span className="h-1.5 w-1.5 rounded-full bg-[#50DC7D]" />
            </React.Fragment>
          ))}
        </div>
      </section>

      {/* POLICY CONTENT */}
      <section className="bg-[#F8F9FA]">
        <div className="mx-auto w-full max-w-[1480px] px-5 py-16 sm:px-8 sm:py-20 lg:px-14 lg:py-28 xl:px-20">

          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.6fr)] lg:gap-16 xl:gap-24">

            {/* LEFT INFORMATION PANEL */}
            <aside className="lg:sticky lg:top-28">

              <p className="mb-4 flex items-center gap-2 font-mono text-[9px] font-medium uppercase tracking-[0.18em] text-neutral-500">
                <span className="h-1.5 w-1.5 rounded-full bg-[#50DC7D]" />
                Privacy information
              </p>

              <h2 className="max-w-lg font-display text-4xl font-bold leading-[1.04] tracking-[-0.065em] sm:text-5xl">
                Your ideas.
                <span className="text-neutral-400">
                  {" "}Your information.
                </span>
              </h2>

              <p className="mt-5 max-w-md text-sm leading-7 text-neutral-500">
                This policy explains how Haris Design Studio handles information
                shared through our website, project enquiries and
                professional interactions.
              </p>

              <div className="mt-8 rounded-[22px] border border-black/[0.08] bg-white p-5 sm:p-6">
                <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-[#F8F9FA]">
                  <Mail className="h-5 w-5 text-neutral-700" />
                </div>

                <p className="font-mono text-[9px] uppercase tracking-[0.15em] text-neutral-400">
                  Need assistance?
                </p>

                <h3 className="mt-2 font-display text-lg font-bold tracking-[-0.04em]">
                  We're here to help.
                </h3>

                <p className="mt-2 text-xs leading-6 text-neutral-500">
                  Reach out if you have a privacy-related question
                  or request.
                </p>

                <a
                  href={`mailto:${contactEmail}`}
                  className="mt-5 inline-flex max-w-full items-center gap-2 break-all text-xs font-semibold text-neutral-900 transition-colors hover:text-[#26964B]"
                >
                  {contactEmail}
                  <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                </a>
              </div>

              <div className="mt-5 flex items-start gap-3 rounded-[18px] border border-black/[0.08] bg-white px-4 py-4">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#26964B]" />
                <p className="text-xs leading-6 text-neutral-500">
                  We encourage clear communication and responsible
                  handling of information throughout our work.
                </p>
              </div>
            </aside>

            {/* POLICY SECTIONS */}
            <div className="min-w-0 rounded-[26px] border border-black/[0.08] bg-white px-5 sm:px-8 lg:px-10">

              <PolicySection
                number="01"
                icon={<FileText className="h-5 w-5" />}
                title="About this Privacy Policy"
              >
                <p>
                  This Privacy Policy explains how <strong>Haris Design Studio</strong>
                  ("Haris Design Studio", "we", "us" or "our") handles information
                  submitted through our website and information shared
                  with us during professional interactions.
                </p>

                <p>
                  Haris Design Studio is an independent product design studio
                  exploring ideas and developing thoughtful product
                  concepts. Our areas of work include product concept
                  development, industrial design, product identity,
                  3D visualisation, packaging and product development
                  planning.
                </p>

                <p>
                  This policy applies to information shared through
                  our website, email, project enquiries and other
                  direct communications with the studio.
                </p>
              </PolicySection>

              <PolicySection
                number="02"
                icon={<Database className="h-5 w-5" />}
                title="Information We May Collect"
              >
                <p>
                  We may receive personal or professional information
                  when you contact us, discuss a project, request a
                  quotation or otherwise choose to communicate with us.
                </p>

                <p>This may include:</p>

                <BulletList
                  items={[
                    "Your name and professional designation",
                    "Email address and phone or WhatsApp number",
                    "Company, brand or organisation name",
                    "Project requirements and design briefs",
                    "Product references, sketches, images or documents you share",
                    "Budget, timelines and other project-related information",
                    "Other information you voluntarily include in your communication",
                  ]}
                />

                <p>
                  We may also receive basic technical information
                  associated with website visits, depending on the
                  tools and technologies enabled on the website.
                </p>

                <p>
                  Please avoid sending sensitive personal information
                  unless it is genuinely necessary for the purpose
                  of your enquiry.
                </p>
              </PolicySection>

              <PolicySection
                number="03"
                icon={<BriefcaseBusiness className="h-5 w-5" />}
                title="How We Use Your Information"
              >
                <p>
                  Information shared with Haris Design Studio may be used for
                  reasonable business and project-related purposes,
                  including:
                </p>

                <BulletList
                  items={[
                    "Responding to enquiries and consultation requests",
                    "Understanding product ideas and design requirements",
                    "Reviewing project briefs and reference material",
                    "Preparing proposals, quotations and project discussions",
                    "Communicating about project progress and deliverables",
                    "Coordinating with clients and relevant project collaborators",
                    "Providing support relating to our work",
                    "Maintaining necessary business and project records",
                  ]}
                />

                <p>
                  We do not intend to use your contact information
                  for unrelated promotional communications without
                  an appropriate basis or permission where required
                  by applicable law.
                </p>
              </PolicySection>

              <PolicySection
                number="04"
                icon={<Lightbulb className="h-5 w-5" />}
                title="Project Ideas & Shared Materials"
              >
                <p>
                  During project discussions, you may choose to share
                  product ideas, sketches, design references, documents,
                  images, specifications or other project materials.
                </p>

                <p>
                  We use such materials to understand and discuss the
                  relevant enquiry or project. Access should be limited
                  to people who reasonably need the information for
                  that purpose.
                </p>

                <p>
                  You should only share materials that you are
                  authorised to disclose. If a project requires
                  additional confidentiality protections, those
                  arrangements should be discussed and agreed
                  separately in writing.
                </p>

                <p>
                  This Privacy Policy does not itself constitute
                  a non-disclosure agreement, intellectual property
                  assignment or guarantee of confidentiality for
                  every project discussion.
                </p>
              </PolicySection>

              <PolicySection
                number="05"
                icon={<Lock className="h-5 w-5" />}
                title="Data Protection & Security"
              >
                <p>
                  We aim to take reasonable precautions to protect
                  information shared with us against unauthorised
                  access, misuse, alteration or disclosure.
                </p>

                <p>
                  Such precautions may include limiting access to
                  relevant information, using appropriate account
                  security measures and exercising care when sharing
                  project materials.
                </p>

                <p>
                  However, no method of electronic transmission,
                  online communication or digital storage can be
                  guaranteed to be completely secure. We cannot
                  promise absolute security of information transmitted
                  over the internet.
                </p>
              </PolicySection>

              <PolicySection
                number="06"
                icon={<UserCheck className="h-5 w-5" />}
                title="Sharing of Information"
              >
                <p>
                  We do not sell, rent or trade personal information
                  submitted directly to us.
                </p>

                <p>
                  Information may be shared where reasonably necessary
                  for purposes such as:
                </p>

                <BulletList
                  items={[
                    "Responding to or carrying out a service you have requested",
                    "Working with relevant project collaborators or specialists",
                    "Using necessary email, hosting or communication infrastructure",
                    "Complying with applicable legal requirements",
                    "Protecting our rights, property, security or legitimate business interests",
                    "Addressing fraud, abuse or unauthorised activity",
                  ]}
                />

                <p>
                  Where a third-party service is involved, its own
                  terms and privacy practices may also apply. We
                  encourage you to review the relevant provider's
                  policies where appropriate.
                </p>
              </PolicySection>

              <PolicySection
                number="07"
                icon={<Globe2 className="h-5 w-5" />}
                title="Cookies & Website Technologies"
              >
                <p>
                  Our website may use cookies, local storage,
                  analytics tools or similar technologies where
                  enabled and necessary for website functionality,
                  security, performance measurement or understanding
                  general website usage.
                </p>

                <p>
                  Depending on the tools used, technical information
                  may include browser type, device information,
                  referring pages, approximate location and
                  interactions with website pages.
                </p>

                <p>
                  You may be able to manage or restrict cookies
                  through your browser settings. Disabling certain
                  technologies may affect some website functionality.
                </p>

                <p>
                  The actual information collected depends on the
                  website technologies and third-party tools enabled
                  at the time of your visit.
                </p>
              </PolicySection>

              <PolicySection
                number="08"
                icon={<Eye className="h-5 w-5" />}
                title="Third-Party Links & Services"
              >
                <p>
                  Our website, portfolio or communications may contain
                  links to external websites, social media platforms,
                  hosting services or other third-party services.
                </p>

                <p>
                  These external platforms operate independently
                  and may collect information according to their
                  own privacy policies and terms.
                </p>

                <p>
                  Haris Design Studio does not control the privacy practices,
                  security or content of external websites. We
                  recommend reviewing their policies before
                  providing personal information.
                </p>
              </PolicySection>

              <PolicySection
                number="09"
                icon={<ClipboardList className="h-5 w-5" />}
                title="Data Retention"
              >
                <p>
                  We aim to retain information only for as long
                  as reasonably necessary for the purpose for
                  which it was collected.
                </p>

                <p>
                  This may include retaining information for
                  ongoing project communication, service delivery,
                  business records, contractual requirements,
                  legal obligations or the resolution of disputes.
                </p>

                <p>
                  When information is no longer reasonably required,
                  we may delete or securely dispose of it, subject
                  to applicable legal and legitimate business
                  record requirements.
                </p>
              </PolicySection>

              <PolicySection
                number="10"
                icon={<UserCheck className="h-5 w-5" />}
                title="Your Privacy Choices & Rights"
              >
                <p>
                  Depending on applicable law, you may have rights
                  relating to personal information that we hold
                  about you.
                </p>

                <p>These may include the ability to:</p>

                <BulletList
                  items={[
                    "Request information about personal data we hold about you",
                    "Request correction of inaccurate or incomplete information",
                    "Request deletion of personal information where legally applicable",
                    "Withdraw consent where processing is based on consent",
                    "Raise questions or concerns about how information is handled",
                  ]}
                />

                <p>
                  To make a request, contact us using the email
                  address provided in this policy. We may need
                  to verify your identity before responding to
                  certain requests.
                </p>

                <p>
                  Requests will be considered and handled in
                  accordance with applicable law.
                </p>
              </PolicySection>

              <PolicySection
                number="11"
                title="Children's Privacy"
              >
                <p>
                  Our website and professional services are intended
                  for general business, creative and professional
                  interactions.
                </p>

                <p>
                  We do not knowingly seek personal information
                  from children for purposes unrelated to our
                  services. If you believe that a child has
                  provided personal information to us, please
                  contact us so that we can review the matter.
                </p>
              </PolicySection>

              <PolicySection
                number="12"
                title="Changes to This Policy"
              >
                <p>
                  We may revise this Privacy Policy from time to
                  time to reflect changes in our studio, website,
                  working practices, technology or applicable
                  legal requirements.
                </p>

                <p>
                  Any revised version will be published on this
                  page with an updated "Last updated" date.
                </p>

                <p>
                  We encourage visitors and clients to review
                  this page periodically.
                </p>
              </PolicySection>

              <PolicySection
                number="13"
                icon={<Mail className="h-5 w-5" />}
                title="Contact Haris Design Studio"
              >
                <p>
                  If you have questions, concerns or requests
                  relating to this Privacy Policy or the handling
                  of your information, you can contact our studio.
                </p>

                <div className="mt-5 flex items-start gap-4 rounded-[18px] border border-black/[0.08] bg-[#F8F9FA] p-4 sm:p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-black/[0.08] bg-white">
                    <Mail className="h-5 w-5 text-neutral-700" />
                  </div>

                  <div className="min-w-0">
                    <p className="mb-1 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-neutral-400">
                      Email
                    </p>

                    <a
                      href={`mailto:${contactEmail}`}
                      className="break-all text-sm font-semibold text-neutral-900 transition-colors hover:text-[#26964B] sm:text-base"
                    >
                      {contactEmail}
                    </a>

                    <p className="mt-2 text-xs text-neutral-500">
                      Haris Design Studio — Independent Product Design Studio
                    </p>
                  </div>
                </div>
              </PolicySection>
            </div>
          </div>

          {/* DISCLAIMER */}
          <div className="mt-10 border-t border-black/[0.08] pt-6">
            <p className="max-w-4xl text-xs leading-6 text-neutral-400 sm:text-sm">
              This Privacy Policy is intended to explain our general
              approach to information handling. It is not a substitute
              for legal advice. Its contents should be reviewed and
              adapted to reflect your actual business operations,
              website technologies and applicable legal requirements.
            </p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1480px] px-5 py-16 sm:px-8 sm:py-20 lg:px-14 lg:py-24 xl:px-20">

          <div className="relative overflow-hidden rounded-[28px] bg-[#101211]">

            <div className="pointer-events-none absolute -right-20 -top-32 h-[420px] w-[420px] rounded-full border border-white/[0.07]" />
            <div className="pointer-events-none absolute -right-8 -top-20 h-[300px] w-[300px] rounded-full border border-white/[0.07]" />
            <div className="pointer-events-none absolute -right-20 -top-10 h-[180px] w-[180px] rounded-full bg-[#50DC7D]/10 blur-[70px]" />

            <div className="absolute inset-y-0 left-0 w-1 bg-[#50DC7D]" />

            <div className="relative grid gap-8 px-6 py-10 sm:px-10 sm:py-12 md:grid-cols-12 md:items-end md:px-12 md:py-16 lg:px-16">

              <div className="md:col-span-8">
                <p className="mb-5 flex items-center gap-2 font-mono text-[9px] uppercase tracking-[0.18em] text-[#50DC7D]">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#50DC7D]" />
                  We're listening
                </p>

                <h2 className="max-w-3xl font-display text-4xl font-bold leading-[1.04] tracking-[-0.065em] text-white sm:text-5xl lg:text-6xl">
                  Questions deserve
                  <span className="text-neutral-500"> clear answers.</span>
                </h2>

                <p className="mt-6 max-w-xl text-sm leading-7 text-neutral-400 sm:text-base sm:leading-8">
                  If you have a question about your information
                  or how we handle it, feel free to get in touch.
                </p>
              </div>

              <div className="md:col-span-4 md:flex md:justify-end">
                <a
                  href={`mailto:${contactEmail}`}
                  className="group inline-flex min-h-14 w-full items-center justify-center gap-3 rounded-full bg-[#50DC7D] px-6 py-4 text-sm font-bold text-[#101211] transition-all duration-300 hover:bg-white sm:w-auto"
                >
                  Contact our studio

                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#101211] text-white transition-transform duration-300 group-hover:translate-x-1">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </a>
              </div>
            </div>

            <div className="relative flex flex-col gap-3 border-t border-white/10 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-12 lg:px-16">
              <span className="font-mono text-[9px] uppercase tracking-[0.15em] text-neutral-500">
                Haris Design Studio
              </span>

              <Link
                to="/"
                className="inline-flex items-center gap-2 text-xs font-medium text-neutral-300 transition-colors hover:text-[#50DC7D]"
              >
                Return to home
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-black/[0.08] bg-[#F8F9FA]">
        <div className="mx-auto flex w-full max-w-[1480px] flex-col gap-4 px-5 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-14 xl:px-20">

          <p className="text-xs text-neutral-400">
            © {new Date().getFullYear()} Haris Design Studio. All rights reserved.
          </p>

          <div className="flex flex-wrap items-center gap-5">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-xs font-semibold text-neutral-500 transition-colors hover:text-neutral-950"
            >
              Return to Haris Design Studio
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </footer>

      {/* PAGE-SCOPED STYLES */}
      <style>{`
        .h2c-privacy {
          --privacy-green: #50DC7D;
        }

        .h2c-privacy .font-display {
          font-family: "Sora", "Inter", sans-serif;
        }

        .h2c-privacy .font-mono {
          font-family: "DM Mono", monospace;
        }

        @keyframes privacy-marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        .h2c-privacy .animate-privacy-marquee {
          animation: privacy-marquee 32s linear infinite;
        }

        @media (prefers-reduced-motion: reduce) {
          .h2c-privacy .animate-privacy-marquee {
            animation: none;
          }

          .h2c-privacy *,
          .h2c-privacy *::before,
          .h2c-privacy *::after {
            scroll-behavior: auto !important;
            transition-duration: 0.01ms !important;
            animation-duration: 0.01ms !important;
          }
        }
      `}</style>
    </main>
  );
};

/* OVERVIEW ITEM */

interface OverviewItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
  last?: boolean;
}

const OverviewItem = ({
  icon,
  title,
  description,
  last = false,
}: OverviewItemProps) => (
  <div
    className={`flex items-start gap-4 border-b border-black/[0.08] py-6 sm:pr-5 lg:my-5 lg:border-b-0 lg:py-2 ${
      last ? "lg:pl-6" : "lg:border-r lg:pr-6"
    }`}
  >
    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-black/[0.08] bg-white text-neutral-700">
      {icon}
    </div>

    <div>
      <h2 className="mb-1.5 text-sm font-bold text-neutral-900">
        {title}
      </h2>

      <p className="max-w-md text-xs leading-6 text-neutral-500 sm:text-sm">
        {description}
      </p>
    </div>
  </div>
);

/* POLICY SECTION */

interface PolicySectionProps {
  number: string;
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

const PolicySection = ({
  number,
  title,
  icon,
  children,
}: PolicySectionProps) => (
  <section className="border-b border-black/[0.08] py-8 last:border-b-0 sm:py-9">

    <div className="mb-5 flex items-start gap-4">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-black/[0.08] bg-[#F8F9FA] text-neutral-700">
        {icon ?? (
          <span className="font-mono text-xs font-semibold text-neutral-500">
            {number}
          </span>
        )}
      </div>

      <div className="min-w-0 pt-0.5">
        <span className="font-mono text-[9px] font-medium uppercase tracking-[0.15em] text-neutral-400">
          Section {number}
        </span>

        <h2 className="mt-1 font-display text-xl font-bold leading-tight tracking-[-0.04em] text-neutral-950 sm:text-2xl">
          {title}
        </h2>
      </div>
    </div>

    <div className="space-y-4 text-sm leading-7 text-neutral-600 sm:text-[15px]">
      {children}
    </div>
  </section>
);

/* BULLET LIST */

const BulletList = ({ items }: { items: string[] }) => (
  <ul className="my-4 space-y-3">
    {items.map((item) => (
      <li key={item} className="flex items-start gap-3">
        <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#50DC7D]" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

export default PrivacyPolicy;
