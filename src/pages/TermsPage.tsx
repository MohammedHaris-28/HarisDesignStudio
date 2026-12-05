
import React from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  ArrowUpRight,
  ShieldCheck,
  Mail,
  FileText,
  BriefcaseBusiness,
  CreditCard,
  Lightbulb,
  Users,
  RefreshCw,
  LockKeyhole,
  AlertTriangle,
  Scale,
  Layers3,
  Package,
  Ruler,
} from "lucide-react";

const TermsOfService: React.FC = () => {
  const lastUpdated = "December 5, 2026";
  const contactEmail = "mohammedharis2805@gmail.com";

  return (
    <main className="relative min-h-screen overflow-x-clip bg-[#F8F9FA] font-sans text-[#101211] antialiased selection:bg-[#50DC7D]/30">
      {/* Background grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-40"
      >
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)] bg-[size:32px_32px]" />
      </div>

      {/* Hero */}
      <header className="relative z-10 border-b border-[#101211]/10 bg-white">
        <div className="mx-auto w-full max-w-[1480px] px-5 pb-10 pt-8 sm:px-8 sm:pb-14 sm:pt-10 lg:px-12 lg:pb-16 2xl:px-16">
          <Link
            to="/"
            className="group mb-12 inline-flex items-center gap-2 rounded-full border border-[#101211]/10 bg-[#F8F9FA] px-4 py-2.5 text-xs font-semibold text-neutral-600 transition-all hover:border-[#50DC7D] hover:bg-[#50DC7D]/10 hover:text-[#101211] sm:mb-16"
          >
            <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-1" />
            Back to home
          </Link>

          <div className="grid items-end gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-8">
              <div className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-[#101211]/10 bg-[#F8F9FA] px-3.5 py-2">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#50DC7D] opacity-50" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-[#50DC7D]" />
                </span>
                <span className="font-mono text-[10px] font-medium uppercase tracking-[0.16em] text-[#555B57]">
                  Legal / Studio Terms
                </span>
              </div>

              <h1 className="max-w-5xl text-[clamp(3rem,7vw,6.8rem)] font-bold leading-[0.94] tracking-[-0.075em]">
                Terms of
                <br />
                <span className="text-[#A4AAA6]">Engagement.</span>
              </h1>

              <p className="mt-7 max-w-2xl text-sm leading-7 text-[#686E69] sm:text-base sm:leading-8">
                A clear understanding of how we work together — from the first
                conversation and project scope to design development, approvals,
                payments and final handover.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2">
                <span className="font-mono text-[10px] uppercase tracking-[0.13em] text-[#858B86]">
                  Last updated: {lastUpdated}
                </span>
                <span className="hidden h-1 w-1 rounded-full bg-[#50DC7D] sm:block" />
                <span className="font-mono text-[10px] uppercase tracking-[0.13em] text-[#858B86]">
                  15 sections
                </span>
              </div>
            </div>

            <div className="hidden lg:col-span-4 lg:block">
              <div className="rounded-[26px] border border-[#101211]/10 bg-[#F8F9FA] p-7 xl:p-8">
                <div className="mb-8 flex h-12 w-12 items-center justify-center rounded-2xl border border-[#101211]/10 bg-white">
                  <ShieldCheck className="h-6 w-6 text-[#303A33]" />
                </div>
                <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#858B86]">
                  Our approach
                </p>
                <p className="mt-3 text-lg font-semibold leading-7 tracking-[-0.035em] text-[#101211]">
                  Thoughtful work.
                  <br />
                  Clear partnerships.
                </p>
                <p className="mt-3 text-sm leading-7 text-[#737A74]">
                  Every engagement should have a shared understanding of its
                  purpose, scope, responsibilities and expectations.
                </p>
                <div className="mt-7 h-1 w-14 rounded-full bg-[#50DC7D]" />
              </div>
            </div>
          </div>

          <div className="mt-12 flex flex-col gap-3 border-t border-[#101211]/10 pt-5 sm:mt-16 sm:flex-row sm:items-center sm:justify-between">
            <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#858B86]">
              Haris Design Studio
            </span>
            <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#858B86]">
              Terms / Projects / Collaboration
            </span>
          </div>
        </div>
      </header>

      {/* Overview */}
      <section className="relative z-10 border-b border-[#101211]/10 bg-white">
        <div className="mx-auto grid w-full max-w-[1480px] grid-cols-1 gap-3 px-5 py-5 sm:grid-cols-2 sm:px-8 sm:py-7 lg:px-12 2xl:px-16">
          <OverviewItem
            icon={<BriefcaseBusiness className="h-5 w-5" />}
            title="Project-specific agreements"
            description="The approved proposal, quotation or written agreement defines the scope, deliverables, fees, milestones and expected timeline."
          />
          <OverviewItem
            icon={<Users className="h-5 w-5" />}
            title="A collaborative process"
            description="Good outcomes depend on clear communication, timely feedback, shared decisions and realistic expectations from both parties."
          />
        </div>
      </section>

      {/* Terms body */}
      <section className="relative z-10">
        <div className="mx-auto w-full max-w-[1480px] px-5 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20 2xl:px-16">
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,0.72fr)_minmax(0,1.6fr)] lg:gap-14 xl:gap-20">
            {/* Sidebar */}
            <aside className="lg:sticky lg:top-8">
              <div className="rounded-[26px] border border-[#101211]/10 bg-white p-6 sm:p-7">
                <p className="mb-4 font-mono text-[10px] font-medium uppercase tracking-[0.18em] text-[#858B86]">
                  Terms guide
                </p>

                <h2 className="max-w-lg text-3xl font-bold leading-[1.08] tracking-[-0.06em] sm:text-4xl">
                  A shared
                  <span className="text-[#A4AAA6]"> understanding.</span>
                </h2>

                <p className="mt-5 text-sm leading-7 text-[#737A74]">
                  These terms provide the general framework for working with
                  Haris Design Studio. Individual projects may have additional requirements
                  and conditions agreed in writing.
                </p>

                <div className="mt-7 flex items-center justify-between border-t border-[#101211]/10 pt-5">
                  <span className="font-mono text-[10px] uppercase tracking-[0.13em] text-[#858B86]">
                    Document
                  </span>
                  <span className="rounded-full bg-[#50DC7D]/15 px-3 py-1.5 font-mono text-[10px] font-semibold text-[#287B42]">
                    TERMS / 2026
                  </span>
                </div>

                <div className="mt-7 rounded-2xl border border-[#50DC7D]/30 bg-[#F6FBF7] p-4">
                  <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#858B86]">
                    Questions about a project?
                  </p>
                  <a
                    href={`mailto:${contactEmail}`}
                    className="mt-2 inline-flex items-center gap-2 break-all text-sm font-semibold text-[#101211] transition-colors hover:text-[#26964B]"
                  >
                    {contactEmail}
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0" />
                  </a>
                </div>
              </div>
            </aside>

            {/* Main content */}
            <div className="min-w-0 overflow-hidden rounded-[26px] border border-[#101211]/10 bg-white px-5 sm:px-8 lg:px-10">
              <TermsSection
                number="01"
                icon={<FileText className="h-5 w-5" />}
                title="Acceptance and scope of these terms"
              >
                <p>
                  These Terms of Service (“Terms”) apply to the website,
                  enquiries, proposals and professional engagements offered by
                  <strong> Haris Design Studio</strong> (“Haris Design Studio”, “we”, “us” or “our”), an
                  independent product design studio based in India.
                </p>
                <p>
                  Our work may involve product concept development, industrial
                  design, product and brand identity, 3D visualisation, packaging
                  design, design documentation and related creative or
                  development planning services.
                </p>
                <p>
                  By using our website, contacting us, requesting a proposal,
                  approving a quotation, making a payment or authorising work
                  to begin, you acknowledge these Terms to the extent applicable
                  to that interaction.
                </p>
                <p>
                  A signed contract, approved quotation, proposal, invoice or
                  other written project agreement may contain additional
                  conditions. Where a specific project agreement conflicts with
                  these general Terms, the project-specific agreement will
                  take precedence for that project, to the extent permitted by
                  applicable law.
                </p>
              </TermsSection>

              <TermsSection
                number="02"
                icon={<Lightbulb className="h-5 w-5" />}
                title="Our services and project scope"
              >
                <p>
                  We work on design-led projects that explore ideas, solve
                  product and presentation challenges, and develop concepts
                  into more considered design outcomes.
                </p>
                <p>Depending on the agreed engagement, our services may include:</p>
                <BulletList
                  items={[
                    "Product research, concept exploration and ideation.",
                    "Industrial design, form development and design refinement.",
                    "Product identity, visual language and brand-related design.",
                    "3D modelling, visualisation, rendering and presentation materials.",
                    "Packaging concepts, layout development and visual presentation.",
                    "Product development planning, design specifications and supporting documentation.",
                    "Coordination with specialist partners where a project requires additional expertise.",
                  ]}
                />
                <p>
                  The exact scope, deliverables, formats, number of concepts,
                  revisions, milestones, exclusions and fees will be defined
                  in the relevant proposal or written agreement.
                </p>
                <p>
                  Unless specifically agreed, a design engagement does not
                  automatically include engineering validation, working
                  prototypes, tooling, manufacturing, certification, regulatory
                  approvals, sourcing or mass production.
                </p>
                <p>
                  Any additional service or deliverable outside the agreed
                  scope may require a separate estimate and written approval.
                </p>
              </TermsSection>

              <TermsSection
                number="03"
                icon={<FileText className="h-5 w-5" />}
                title="Enquiries, proposals and quotations"
              >
                <p>
                  Initial discussions and enquiries help us understand the
                  project, its objectives and its requirements. An enquiry or
                  preliminary discussion does not by itself create an obligation
                  for either party to proceed with a project.
                </p>
                <p>
                  Where appropriate, we may prepare a proposal or quotation
                  describing the proposed approach, scope, deliverables,
                  estimated schedule and commercial terms.
                </p>
                <BulletList
                  items={[
                    "A quotation is based on the information and requirements available when it is prepared.",
                    "Any validity period or expiry date stated in a quotation will apply.",
                    "A project is considered approved when the required written acceptance and other agreed commencement conditions are fulfilled.",
                    "Changes to the brief or requirements after approval may affect the quotation, timeline or deliverables.",
                    "We may decline an enquiry where the requirements, timeline or working conditions are not suitable.",
                  ]}
                />
                <p>
                  We will aim to clarify significant assumptions and exclusions
                  before work begins.
                </p>
              </TermsSection>

              <TermsSection
                number="04"
                icon={<CreditCard className="h-5 w-5" />}
                title="Pricing, advance payments and invoices"
              >
                <p>
                  Project fees, applicable taxes, payment milestones, advance
                  amounts and due dates will be stated in the relevant quotation,
                  invoice or written agreement.
                </p>
                <BulletList
                  items={[
                    "Work may begin after the required advance payment and written project approval have been received.",
                    "Payments should be made using the verified payment details provided through our official communication or invoice.",
                    "The client is responsible for applicable taxes, bank charges and third-party expenses unless expressly included in the agreed price.",
                    "Domain registrations, software licences, specialist services, materials, prototypes, manufacturing and other external costs are separate unless stated otherwise.",
                    "Where milestone payments are agreed, each payment becomes due according to the stated schedule.",
                    "We may pause work or withhold further deliverables where an agreed payment remains overdue.",
                    "Additional work outside the approved scope may be quoted and invoiced separately.",
                  ]}
                />
                <p>
                  Payments for completed work and costs already committed to
                  the project are generally non-refundable, subject to
                  applicable law and the specific project agreement.
                </p>
                <p>
                  Any refund, cancellation adjustment or unused advance
                  treatment will be considered according to the work completed,
                  expenses committed and written terms agreed for that project.
                </p>
              </TermsSection>

              <TermsSection
                number="05"
                icon={<Users className="h-5 w-5" />}
                title="Client responsibilities and collaboration"
              >
                <p>
                  A successful design engagement requires active participation
                  from both parties. You agree to provide the information,
                  decisions, materials and feedback reasonably necessary for
                  the agreed work.
                </p>
                <BulletList
                  items={[
                    "Provide an accurate project brief, objectives, constraints and relevant requirements.",
                    "Supply reference materials, brand assets, technical information and other agreed inputs in a timely manner.",
                    "Confirm that you own or have permission to use any materials, images, designs, data or intellectual property you provide.",
                    "Review concepts, presentations and deliverables carefully and communicate consolidated feedback.",
                    "Provide approvals and decisions within reasonable or agreed review periods.",
                    "Avoid requesting work that is unlawful, deceptive, infringing or otherwise prohibited.",
                  ]}
                />
                <p>
                  Delays in receiving information, materials, feedback or
                  approvals may affect the project schedule. We will make
                  reasonable efforts to communicate any resulting changes.
                </p>
              </TermsSection>

              <TermsSection
                number="06"
                icon={<RefreshCw className="h-5 w-5" />}
                title="Revisions, feedback and change requests"
              >
                <p>
                  The number of concepts, revision rounds and review stages
                  included in a project will be defined in the relevant
                  proposal or agreement.
                </p>
                <p>
                  A revision generally means a refinement or adjustment to an
                  agreed direction. A change in the original brief, a new
                  direction after approval, additional concepts or a substantial
                  redesign may be treated as additional work.
                </p>
                <BulletList
                  items={[
                    "Feedback should be clear and relevant to the agreed objectives.",
                    "Major changes to the brief may require a revised scope and estimate.",
                    "Additional revision rounds may involve additional fees.",
                    "Approval of a design stage may be used as the basis for proceeding to the next stage.",
                  ]}
                />
                <p>
                  We will communicate significant scope or cost changes for
                  approval before proceeding with the additional work.
                </p>
              </TermsSection>

              <TermsSection
                number="07"
                icon={<Layers3 className="h-5 w-5" />}
                title="Design deliverables and project handover"
              >
                <p>
                  Deliverables will be supplied in the formats and at the
                  stages described in the project agreement. Depending on the
                  engagement, these may include concept presentations, design
                  files, 3D visuals, renders, packaging layouts, specifications
                  or supporting documentation.
                </p>
                <p>
                  Editable source files, working files, CAD files, 3D model
                  files, production-ready artwork and other underlying materials
                  are included only when expressly stated in the agreement.
                </p>
                <p>
                  The client is responsible for reviewing the final deliverables
                  and confirming that they meet the agreed requirements before
                  using them for further development, production or publication.
                </p>
                <p>
                  Handover may be subject to completion of agreed payments and
                  other project obligations.
                </p>
              </TermsSection>

              <TermsSection
                number="08"
                icon={<LockKeyhole className="h-5 w-5" />}
                title="Intellectual property and ownership"
              >
                <p>
                  Each party retains ownership of intellectual property,
                  materials and assets that it owned or developed independently
                  before the project.
                </p>
                <p>
                  The client retains ownership of materials supplied by the
                  client. Haris Design Studio retains rights in its pre-existing methods,
                  processes, reusable tools, templates, know-how and general
                  design resources.
                </p>
                <p>
                  Ownership or licensing of project-specific deliverables will
                  be governed by the relevant written agreement. Where transfer
                  of ownership is agreed, it will generally take effect after
                  full payment of the agreed fees, subject to any stated
                  exclusions or third-party rights.
                </p>
                <p>
                  Third-party fonts, software, stock assets, plugins, materials
                  or other licensed resources remain subject to their respective
                  licence terms.
                </p>
                <p>
                  Neither party may use the other party's trademarks, branding
                  or proprietary materials outside the agreed purpose without
                  appropriate permission.
                </p>
              </TermsSection>

              <TermsSection
                number="09"
                icon={<Package className="h-5 w-5" />}
                title="Prototypes, manufacturing and technical evaluation"
              >
                <p>
                  Product concepts, 3D models, renders and design documentation
                  are design outputs. They should not automatically be treated
                  as proof that a product is technically validated, safe,
                  manufacturable or ready for commercial production.
                </p>
                <p>
                  Unless expressly included in a written agreement, Haris Design Studio does
                  not guarantee engineering feasibility, structural performance,
                  material suitability, regulatory compliance, safety
                  certification, tooling readiness or manufacturing results.
                </p>
                <p>
                  Before a product is prototyped, manufactured, marketed or
                  distributed, the client should arrange appropriate technical
                  evaluation, testing, engineering review and regulatory
                  assessment through qualified specialists where required.
                </p>
                <p>
                  If specialist partners are involved, their responsibilities,
                  fees and deliverables should be clarified separately or
                  documented within the project agreement.
                </p>
              </TermsSection>

              <TermsSection
                number="10"
                icon={<ShieldCheck className="h-5 w-5" />}
                title="Confidentiality and project information"
              >
                <p>
                  During a project, either party may share non-public
                  information such as business plans, product concepts,
                  technical references, commercial details or project materials.
                </p>
                <p>
                  Both parties should use such information only for the
                  purpose for which it was shared and take reasonable care
                  when handling it.
                </p>
                <p>
                  Information that is already public, independently developed,
                  lawfully received from another source or required to be
                  disclosed by law may not be treated as confidential to the
                  same extent.
                </p>
                <p>
                  If a project requires specific confidentiality obligations,
                  non-disclosure arrangements or restrictions on portfolio
                  display, those requirements should be agreed in writing
                  before the relevant information is shared or work begins.
                </p>
              </TermsSection>

              <TermsSection
                number="11"
                icon={<AlertTriangle className="h-5 w-5" />}
                title="Third-party services and external dependencies"
              >
                <p>
                  Certain projects may involve external manufacturers,
                  prototyping facilities, material suppliers, software,
                  specialist consultants, hosting providers or other third-party
                  services.
                </p>
                <p>
                  These parties operate independently and may have their own
                  terms, prices, timelines, licences and limitations. Unless
                  otherwise agreed, Haris Design Studio does not control their operations
                  or guarantee their availability, performance or decisions.
                </p>
                <p>
                  Third-party costs and services will be communicated as part
                  of the project scope where reasonably identifiable. Any
                  external engagement requiring the client's approval should
                  be confirmed before the commitment is made.
                </p>
              </TermsSection>

              <TermsSection
                number="12"
                icon={<Scale className="h-5 w-5" />}
                title="Disclaimers and limitation of liability"
              >
                <p>
                  We aim to carry out agreed work with reasonable care,
                  professional judgement and attention to the project brief.
                  However, design work involves creative decisions and
                  interpretation, and we do not guarantee a particular
                  commercial result, market response, sales performance,
                  investment outcome or production result.
                </p>
                <p>
                  Unless expressly agreed in writing, we are not responsible
                  for decisions made by manufacturers, suppliers, testing
                  facilities or other independent parties.
                </p>
                <p>
                  To the maximum extent permitted by applicable law, Haris Design Studio
                  will not be liable for indirect, incidental or consequential
                  losses arising from the use of project deliverables.
                </p>
                <p>
                  Nothing in these Terms excludes or limits liability that
                  cannot lawfully be excluded or limited under applicable law.
                </p>
              </TermsSection>

              <TermsSection
                number="13"
                icon={<RefreshCw className="h-5 w-5" />}
                title="Pausing, cancellation and termination"
              >
                <p>
                  Either party may request to pause or end a project in
                  accordance with the applicable project agreement.
                </p>
                <p>
                  If a project is paused or cancelled, the parties should
                  communicate in writing to clarify the work completed,
                  outstanding payments, committed expenses, pending
                  deliverables and any agreed handover arrangements.
                </p>
                <p>
                  The client remains responsible for fees relating to work
                  already performed and expenses or commitments reasonably
                  incurred for the project, subject to the written agreement
                  and applicable law.
                </p>
                <p>
                  We may suspend work where required payments are overdue,
                  essential information is not provided, or continued work
                  would involve unlawful or inappropriate activity.
                </p>
              </TermsSection>

              <TermsSection
                number="14"
                icon={<Scale className="h-5 w-5" />}
                title="Governing law and updates to these Terms"
              >
                <p>
                  These Terms are intended to be interpreted in accordance
                  with the laws of India, subject to applicable legal
                  requirements.
                </p>
                <p>
                  In the event of a disagreement, both parties should first
                  attempt to resolve the matter through good-faith
                  communication. Any formal dispute will be handled in
                  accordance with applicable law and any valid project
                  agreement.
                </p>
                <p>
                  We may update these Terms from time to time to reflect
                  changes in our services, working practices or legal
                  requirements. The revised version will be published on
                  this page with an updated date.
                </p>
                <p>
                  The version applicable to a particular project may also
                  depend on the written agreement accepted by the parties
                  for that engagement.
                </p>
              </TermsSection>

              <TermsSection
                number="15"
                icon={<Mail className="h-5 w-5" />}
                title="Contact Haris Design Studio"
              >
                <p>
                  If you have questions about these Terms, a proposal,
                  project scope, payment arrangement or an ongoing engagement,
                  you can contact us through the details below.
                </p>

                <div className="mt-5 flex items-start gap-4 rounded-2xl border border-[#101211]/10 bg-[#F8F9FA] p-4 sm:p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#101211]/10 bg-white">
                    <Mail className="h-5 w-5 text-[#303A33]" />
                  </div>
                  <div className="min-w-0">
                    <p className="mb-1 font-mono text-[9px] font-bold uppercase tracking-[0.14em] text-[#858B86]">
                      General enquiries
                    </p>
                    <a
                      href={`mailto:${contactEmail}`}
                      className="break-all text-sm font-semibold text-[#101211] transition-colors hover:text-[#26964B] sm:text-base"
                    >
                      {contactEmail}
                    </a>
                    <p className="mt-2 text-xs text-[#858B86]">
                      Haris Design Studio — Independent Product Design Studio, India
                    </p>
                  </div>
                </div>
              </TermsSection>
            </div>
          </div>

          {/* Disclaimer */}
          <div className="mt-10 rounded-[22px] border border-[#101211]/10 bg-white p-5 sm:mt-14 sm:p-7">
            <div className="flex items-start gap-3">
              <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F8F9FA]">
                <FileText className="h-4 w-4 text-[#747B75]" />
              </div>
              <div>
                <p className="text-sm font-semibold text-[#101211]">
                  Important information
                </p>
                <p className="mt-2 max-w-4xl text-xs leading-6 text-[#858B86] sm:text-sm">
                  These Terms provide a general framework for website use and
                  professional engagements. They should be reviewed and adapted
                  to your actual business operations and applicable legal
                  requirements before publication. Project-specific proposals
                  and written agreements may contain additional conditions.
                  For information about personal data, please review our{" "}
                  <Link
                    to="/privacy-policy"
                    className="font-semibold text-[#287B42] underline decoration-[#50DC7D] underline-offset-4 transition-colors hover:text-[#101211]"
                  >
                    Privacy Policy
                  </Link>
                  .
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 border-t border-[#101211]/10 bg-white">
        <div className="mx-auto flex w-full max-w-[1480px] flex-col gap-4 px-5 py-7 sm:flex-row sm:items-center sm:justify-between sm:px-8 lg:px-12 2xl:px-16">
          <div>
            <p className="text-xs font-medium text-[#555B57]">
              © {new Date().getFullYear()} Haris Design Studio. All rights reserved.
            </p>
            <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.13em] text-[#A0A6A1]">
              Independent Product Design Studio
            </p>
          </div>

          <Link
            to="/"
            className="group inline-flex items-center gap-2 self-start rounded-full border border-[#101211]/10 px-4 py-2.5 text-xs font-semibold text-[#555B57] transition-all hover:border-[#50DC7D] hover:bg-[#50DC7D]/10 hover:text-[#101211] sm:self-auto"
          >
            Return to Haris Design Studio
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </footer>
    </main>
  );
};

interface OverviewItemProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

const OverviewItem = ({
  icon,
  title,
  description,
}: OverviewItemProps) => (
  <div className="flex items-start gap-4 rounded-[22px] border border-[#101211]/10 bg-[#F8F9FA] p-5 sm:p-6">
    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#101211]/10 bg-white text-[#303A33]">
      {icon}
    </div>
    <div>
      <h2 className="mb-1.5 text-sm font-bold text-[#101211]">{title}</h2>
      <p className="max-w-md text-xs leading-6 text-[#737A74] sm:text-sm">
        {description}
      </p>
    </div>
  </div>
);

interface TermsSectionProps {
  number: string;
  title: string;
  icon?: React.ReactNode;
  children: React.ReactNode;
}

const TermsSection = ({
  number,
  title,
  icon,
  children,
}: TermsSectionProps) => (
  <section className="border-b border-[#101211]/10 py-8 last:border-b-0 sm:py-10">
    <div className="mb-5 flex items-start gap-4">
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#101211]/10 bg-[#F8F9FA] text-[#303A33]">
        {icon ?? (
          <span className="font-mono text-xs font-semibold text-[#737A74]">
            {number}
          </span>
        )}
      </div>

      <div className="min-w-0 pt-0.5">
        <span className="font-mono text-[9px] font-medium uppercase tracking-[0.15em] text-[#A0A6A1]">
          Section {number}
        </span>
        <h2 className="mt-1 text-xl font-bold leading-tight tracking-[-0.045em] text-[#101211] sm:text-2xl">
          {title}
        </h2>
      </div>
    </div>

    <div className="space-y-4 pl-0 text-sm leading-7 text-[#626963] sm:pl-14 sm:text-[15px]">
      {children}
    </div>
  </section>
);

const BulletList = ({ items }: { items: string[] }) => (
  <ul className="my-4 space-y-3">
    {items.map((item) => (
      <li key={item} className="flex items-start gap-3">
        <span className="mt-[10px] h-2 w-2 shrink-0 rounded-full bg-[#50DC7D]" />
        <span>{item}</span>
      </li>
    ))}
  </ul>
);

export default TermsOfService;
