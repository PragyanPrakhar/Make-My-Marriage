import Image from "next/image";
import Link from "next/link";
import portrait from "../../../public/images/home/wedding-portrait.jpg";
import { DashboardPreview } from "./dashboard-preview";

export function Hero() {
  return (
    <section className="relative w-full pt-10 pb-16 md:pt-14 md:pb-24 overflow-hidden">
      <div className="absolute -top-32 left-1/2 -translate-x-1/2 w-[980px] h-[480px] bg-linear-to-b from-primary/5 via-secondary-container/30 to-transparent blur-3xl pointer-events-none rounded-full" />
      <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin relative z-10 flex flex-col items-center text-center">
        <div className="inline-flex items-center gap-space-xs px-space-md py-1.5 rounded-full bg-secondary-container/70 text-primary font-label-md text-label-md mb-space-md shadow-xs">
          <span className="w-2 h-2 rounded-full bg-primary animate-pulse" />
          <span>A better way to plan weddings</span>
        </div>
        <h1 className="font-display text-display-mobile md:text-display font-bold tracking-tight text-on-surface max-w-4xl lg:max-w-6xl mx-auto leading-tight">
          Plan every wedding event,{" "}
          <span className="text-primary italic font-serif">together</span>
          .
        </h1>
        <p className="mt-space-md max-w-2xl lg:max-w-3xl font-body-lg text-body-lg text-secondary">A unified workspace for multi-event wedding schedules, family RSVPs, and expenses.</p>
        <div className="mt-space-lg flex flex-col sm:flex-row items-center gap-space-md w-full sm:w-auto">
          <Link href="/register" className="w-full sm:w-auto inline-flex items-center justify-center gap-space-xs px-space-xl py-3.5 rounded-lg bg-primary-container text-on-primary font-label-md text-label-md hover:bg-primary transition-all shadow-md hover:shadow-lg">
            <span>Start Planning Free</span>
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">arrow_forward</span>
          </Link>
          <a href="#how-it-works" className="w-full sm:w-auto inline-flex items-center justify-center gap-space-xs px-space-xl py-3.5 rounded-lg bg-surface-container-lowest text-on-surface font-label-md text-label-md hover:bg-surface-container transition-all shadow-xs">
            <span>Explore the Platform</span>
            <span className="material-symbols-outlined text-[18px] text-secondary" aria-hidden="true">explore</span>
          </a>
        </div>
        <p className="mt-space-md font-body-sm text-body-sm text-secondary flex items-center justify-center gap-space-sm flex-wrap">
          <span>Free forever</span>
          <span className="inline-block w-1 h-1 rounded-full bg-outline-variant" />
          <span>No credit card required</span>
          <span className="inline-block w-1 h-1 rounded-full bg-outline-variant" />
          <span>Dedicated wedding workspace</span>
        </p>
      </div>
      <DashboardPreview />
    </section>
  );
}

export function PlanningSteps() {
  return (
    <section id="how-it-works" className="w-full py-space-xl bg-surface-container-low/60 scroll-mt-24">
      <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin">
        <div className="max-w-2xl">
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-semibold">Workflow Architecture</span>
          <h2 className="font-headline-lg text-headline-lg font-bold text-on-surface mt-1">From your first plan to your final celebration.</h2>
          <p className="font-body-lg text-body-lg text-secondary mt-2">A unified system built specifically for the depth, pacing, and warmth of multi-event celebrations.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-space-lg mt-space-xl">
          <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-xs flex flex-col justify-between group hover:shadow-md transition-shadow">
            <div>
              <div className="flex items-center justify-between mb-space-md">
                <span className="font-headline-lg text-headline-lg font-bold text-primary/30 group-hover:text-primary transition-colors">01</span>
                <div className="w-10 h-10 rounded-lg bg-secondary-container/50 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">calendar_today</span>
                </div>
              </div>
              <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface">Create your wedding</h3>
              <p className="font-body-md text-body-md text-secondary mt-space-sm">Add your ceremonies, venues, and timings to a shared wedding schedule.</p>
            </div>
          </div>
          <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-xs flex flex-col justify-between group hover:shadow-md transition-shadow">
            <div>
              <div className="flex items-center justify-between mb-space-md">
                <span className="font-headline-lg text-headline-lg font-bold text-primary/30 group-hover:text-primary transition-colors">02</span>
                <div className="w-10 h-10 rounded-lg bg-secondary-container/50 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">group_add</span>
                </div>
              </div>
              <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface">Bring everyone together</h3>
              <p className="font-body-md text-body-md text-secondary mt-space-sm">Invite organizers to help plan and organize your guest list by family.</p>
            </div>
          </div>
          <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-xs flex flex-col justify-between group hover:shadow-md transition-shadow">
            <div>
              <div className="flex items-center justify-between mb-space-md">
                <span className="font-headline-lg text-headline-lg font-bold text-primary/30 group-hover:text-primary transition-colors">03</span>
                <div className="w-10 h-10 rounded-lg bg-secondary-container/50 flex items-center justify-center text-primary">
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">auto_awesome</span>
                </div>
              </div>
              <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface">Plan with confidence</h3>
              <p className="font-body-md text-body-md text-secondary mt-space-sm">Track shared tasks, family RSVPs, and paid and unpaid expenses.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

const additionalPlanningFeatures = [
  {
    icon: "calendar_month",
    title: "See What’s Coming Up",
    description: "View ceremonies and task due dates on one monthly wedding calendar.",
    example: "Dec 12 · Haldi ceremony & venue walkthrough",
  },
  {
    icon: "explore",
    title: "Find and Organize Vendors",
    description: "Discover nearby vendors by category and location. Keep your shortlisted vendors in the wedding workspace.",
    example: "Photographers near Jaipur",
  },
];

export function PlanningFeatures() {
  return (
    <section id="features" className="w-full py-space-xl scroll-mt-24">
      <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin">
        <div className="text-center max-w-2xl mx-auto mb-space-xl">
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-semibold">Core Architecture</span>
          <h2 className="font-headline-lg text-headline-lg font-bold text-on-surface mt-1">Every detail, beautifully organized.</h2>
          <p className="font-body-lg text-body-lg text-secondary mt-2">Purpose-built modules that replace chaotic spreadsheets, endless chat threads, and fragmented notes.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-space-lg">
          <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary mb-space-md">
                <span className="material-symbols-outlined text-[26px]" aria-hidden="true">event_note</span>
              </div>
              <h3 className="font-headline-md text-headline-md font-bold text-on-surface">Plan Every Event</h3>
              <p className="font-body-md text-body-md text-secondary mt-space-xs mb-space-md">Organize each ceremony with its own dates, times, venue, and event details.</p>
              <div className="p-space-md rounded-lg bg-surface-container-low space-y-2 font-mono text-[12px]">
                <div className="flex items-center justify-between p-2 rounded-sm bg-surface-container-lowest">
                  <span className="text-on-surface font-sans font-semibold">Mehndi &amp; Sangeet Agenda</span>
                  <span className="text-primary font-sans font-medium">Grand Ballroom</span>
                </div>
                <div className="flex items-center justify-between text-secondary px-2">
                  <span>06:30 PM • Guest Arrival &amp; High Tea</span>
                  <span className="font-sans text-[11px] bg-secondary-container px-1.5 py-0.5 rounded-sm text-primary">Prompt</span>
                </div>
                <div className="flex items-center justify-between text-secondary px-2">
                  <span>08:00 PM • Family Performances &amp; Choreography</span>
                  <span className="font-sans text-[11px] text-tertiary">9 Sequences</span>
                </div>
                <div className="flex items-center justify-between text-secondary px-2">
                  <span>10:30 PM • Royal Dinner Buffet</span>
                  <span className="font-sans text-[11px] text-primary">Catering Active</span>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary mb-space-md">
                <span className="material-symbols-outlined text-[26px]" aria-hidden="true">groups</span>
              </div>
              <h3 className="font-headline-md text-headline-md font-bold text-on-surface">Keep Everyone in Sync</h3>
              <p className="font-body-md text-body-md text-secondary mt-space-xs mb-space-md">Assign tasks to your organizers and check their progress in the shared workspace.</p>
              <div className="p-space-md rounded-lg bg-surface-container-low space-y-2 font-mono text-[12px]">
                <div className="flex items-center justify-between p-2 rounded-sm bg-surface-container-lowest">
                  <span className="text-on-surface font-sans font-semibold">Active Family Assignees</span>
                  <span className="text-primary font-sans font-medium">4 Leads</span>
                </div>
                <div className="flex items-center justify-between text-secondary px-2 text-[11px] font-sans">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-primary" />
                    {" "}Priya&apos;s Side: Decor, Pandit Ji
                  </span>
                  <span className="font-mono text-primary font-semibold">18 Tasks</span>
                </div>
                <div className="flex items-center justify-between text-secondary px-2 text-[11px] font-sans">
                  <span className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-secondary" />
                    {" "}Rahul&apos;s Side: Baraat, DJ/Sound
                  </span>
                  <span className="font-mono text-primary font-semibold">24 Tasks</span>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary mb-space-md">
                <span className="material-symbols-outlined text-[26px]" aria-hidden="true">mark_email_read</span>
              </div>
              <h3 className="font-headline-md text-headline-md font-bold text-on-surface">Manage Guests &amp; Invitations</h3>
              <p className="font-body-md text-body-md text-secondary mt-space-xs mb-space-md">Group invitations by household with effortless 1-tap confirmation and zero login friction.</p>
              <div className="p-space-md rounded-lg bg-surface-container-low space-y-2 text-[12px]">
                <div className="flex items-center justify-between p-2 rounded-sm bg-surface-container-lowest">
                  <div>
                    <span className="font-semibold text-on-surface">Sharma Household (Mumbai)</span>
                    <span className="text-secondary text-[11px] block">4 Members • Uncle, Aunt + 2 Kids</span>
                  </div>
                  <span className="px-2 py-0.5 rounded-sm bg-secondary-container text-primary font-bold text-[11px]">Attending (4)</span>
                </div>
                <div className="px-2 flex items-center justify-between text-[11px] text-secondary">
                  <span>Invited to: Haldi, Sangeet, Muhurtham</span>
                  <span className="text-primary font-semibold">Jain Meal Requested</span>
                </div>
              </div>
            </div>
          </div>
          <div className="bg-surface-container-lowest p-space-lg rounded-xl shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary mb-space-md">
                <span className="material-symbols-outlined text-[26px]" aria-hidden="true">receipt</span>
              </div>
              <h3 id="expense-ledger" className="font-headline-md text-headline-md font-bold text-on-surface scroll-mt-24">Stay on Top of Expenses</h3>
              <p className="font-body-md text-body-md text-secondary mt-space-xs mb-space-md">Record what&apos;s paid, what&apos;s outstanding, and who paid each expense.</p>
              <div className="p-space-md rounded-lg bg-surface-container-low space-y-2 text-[12px]">
                <div className="flex items-center justify-between p-2 rounded-sm bg-surface-container-lowest">
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary text-[18px]" aria-hidden="true">payments</span>
                    <div>
                      <span className="font-semibold text-on-surface">Catering 2nd Tranche</span>
                      <span className="text-secondary text-[11px] block">Haldi &amp; Sangeet Meals</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className="font-mono font-semibold text-on-surface">₹3,50,000</span>
                    <span className="text-[10px] text-secondary block">Paid by Rahul&apos;s Father</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {additionalPlanningFeatures.map(({ icon, title, description, example }) => (
            <article key={title} className="bg-surface-container-lowest p-space-lg rounded-xl shadow-xs flex flex-col">
              <div className="w-12 h-12 rounded-lg bg-surface-container flex items-center justify-center text-primary mb-space-md">
                <span className="material-symbols-outlined text-[26px]" aria-hidden="true">{icon}</span>
              </div>
              <h3 className="font-headline-md text-headline-md font-bold text-on-surface">{title}</h3>
              <p className="font-body-md text-body-md text-secondary mt-space-xs mb-space-md">{description}</p>
              <p className="mt-auto p-space-md rounded-lg bg-surface-container-low text-[12px] text-primary font-medium">{example}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export function GuestFeaturePreview() {
  return (
    <section id="digital-invitations" className="w-full py-space-xl bg-surface-container-low/40 scroll-mt-24">
      <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-xl items-center">
          <div className="lg:col-span-4 bg-surface-container-lowest p-space-lg rounded-xl shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary mb-space-md">
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">send_and_archive</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface">1. Digital Invitations</h3>
              <p className="font-body-md text-body-md text-secondary mt-space-sm">Send each family a link by email or share it on WhatsApp. Guests RSVP on their invitation page without signing in.</p>
            </div>
            <div className="mt-space-lg p-space-md rounded-lg bg-surface-container-low">
              <div className="text-[12px] font-medium text-on-surface">Invitation link for email or WhatsApp</div>
              <div className="mt-1 text-[11px] text-secondary font-mono bg-surface-container-lowest p-2 rounded-sm truncate">mmm.example/invite/…</div>
              <div className="mt-2 text-[11px] text-primary flex items-center gap-1 font-semibold">
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">lock_open</span>
                {" "}Zero guest login barrier
              </div>
            </div>
          </div>
          <div className="lg:col-span-4 bg-surface-container-lowest p-space-lg rounded-xl shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary mb-space-md">
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">desktop_windows</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface">2. Minimal Wedding Website</h3>
              <p className="font-body-md text-body-md text-secondary mt-space-sm">Share your celebration schedule and venue details on your own wedding website.</p>
            </div>
            <div className="mt-space-lg p-space-md rounded-lg bg-surface-container-low">
              <div className="text-[12px] font-medium text-on-surface">Architectural &amp; Responsive</div>
              <div className="mt-2 flex items-center gap-2">
                <span className="px-2 py-0.5 rounded-sm bg-surface-container-lowest text-[11px] text-secondary font-medium">Maps</span>
                <span className="px-2 py-0.5 rounded-sm bg-surface-container-lowest text-[11px] text-secondary font-medium">Themes</span>
                <span className="px-2 py-0.5 rounded-sm bg-surface-container-lowest text-[11px] text-secondary font-medium">Itinerary</span>
              </div>
              <div className="mt-2 text-[11px] text-primary flex items-center gap-1 font-semibold">
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">bolt</span>
                {" "}Designed for mobile browsers
              </div>
            </div>
          </div>
          <div className="lg:col-span-4 bg-surface-container-lowest p-space-lg rounded-xl shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary mb-space-md">
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">photo_camera</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface">3. Event-Wise Photo Galleries</h3>
              <p className="font-body-md text-body-md text-secondary mt-space-sm">Give each ceremony its own album and upload QR code.</p>
              <a href="#photo-uploads" className="mt-space-sm inline-block text-sm font-semibold text-primary underline underline-offset-4">See how guests share photos</a>
            </div>
            <div className="mt-space-md rounded-lg overflow-hidden relative group">
              <Image alt="An Indian couple smiling together in wedding attire" src={portrait} className="w-full h-44 object-cover object-center group-hover:scale-105 transition-transform duration-500" sizes="(min-width: 1024px) 50vw, 100vw" />
              <div className="absolute inset-0 bg-linear-to-t from-inverse-surface/80 via-transparent to-transparent flex items-end p-3">
                <div className="text-on-primary">
                  <span className="text-[10px] font-mono uppercase bg-primary/80 px-1.5 py-0.5 rounded-sm">Muhurtham Ceremony</span>
                  <p className="text-[12px] font-medium mt-1">Sample gallery · 148 guest photos</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}


export function GuestExperience() {
  return (
    <section className="w-full py-space-xl">
      <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin">
        <div className="max-w-2xl mb-space-xl">
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-semibold">Guest Journey</span>
          <h2 className="font-headline-lg text-headline-lg font-bold text-on-surface mt-1">From the first invitation to the lasting memories.</h2>
          <p className="font-body-lg text-body-lg text-secondary mt-2">Elevate your guests&apos; experience with dignified digital touches that respect their convenience.</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-space-lg">
          <div className="lg:col-span-4 bg-surface-container-lowest p-space-lg rounded-xl shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary mb-space-md">
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">send_and_archive</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface">1. Digital Invitations</h3>
              <p className="font-body-md text-body-md text-secondary mt-space-sm">Choose which ceremonies each family is invited to. They can open the link from email or WhatsApp and give one response for the whole invitation.</p>
            </div>
            <div className="mt-space-lg p-space-md rounded-lg bg-surface-container-low">
              <div className="text-[12px] font-medium text-on-surface">Invitation link for email or WhatsApp</div>
              <div className="mt-1 text-[11px] text-secondary font-mono bg-surface-container-lowest p-2 rounded-sm truncate">mmm.example/invite/…</div>
              <div className="mt-2 text-[11px] text-primary flex items-center gap-1 font-semibold">
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">lock_open</span>
                {" "}Zero guest login barrier
              </div>
            </div>
          </div>
          <div className="lg:col-span-4 bg-surface-container-lowest p-space-lg rounded-xl shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary mb-space-md">
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">desktop_windows</span>
              </div>
              <h3 className="font-headline-sm text-headline-sm font-bold text-on-surface">2. Minimal Wedding Website</h3>
              <p className="font-body-md text-body-md text-secondary mt-space-sm">Publish your schedule and venue maps in a theme you choose. You can also add a YouTube Live stream for guests who can&apos;t attend in person.</p>
            </div>
            <div className="mt-space-lg p-space-md rounded-lg bg-surface-container-low">
              <div className="text-[12px] font-medium text-on-surface">Architectural &amp; Responsive</div>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <span className="px-2 py-0.5 rounded-sm bg-surface-container-lowest text-[11px] text-secondary font-medium">Map Coordinates</span>
                <span className="px-2 py-0.5 rounded-sm bg-surface-container-lowest text-[11px] text-secondary font-medium">Event Schedule</span>
                <span className="px-2 py-0.5 rounded-sm bg-surface-container-lowest text-[11px] text-secondary font-medium">YouTube Live</span>
              </div>
              <div className="mt-2 text-[11px] text-primary flex items-center gap-1 font-semibold">
                <span className="material-symbols-outlined text-[14px]" aria-hidden="true">bolt</span>
                {" "}Guests can open it on their phones
              </div>
            </div>
          </div>
          <div className="lg:col-span-4 bg-surface-container-lowest p-space-lg rounded-xl shadow-xs flex flex-col justify-between">
            <div>
              <div className="w-10 h-10 rounded-lg bg-surface-container flex items-center justify-center text-primary mb-space-md">
                <span className="material-symbols-outlined text-[22px]" aria-hidden="true">photo_camera</span>
              </div>
              <h3 id="photo-uploads" className="font-headline-sm text-headline-sm font-bold text-on-surface scroll-mt-24">3. Scan to Share Photos</h3>
              <p className="font-body-md text-body-md text-secondary mt-space-sm">Guests can add their photos to the right ceremony album straight from their phones.</p>
              <ol className="mt-space-md space-y-space-sm rounded-lg bg-surface-container-low p-space-md text-sm text-secondary">
                <li><strong className="text-primary">Share.</strong> The organizer puts the album&apos;s upload QR code on tables or signs.</li>
                <li><strong className="text-primary">Scan.</strong> Guests scan it with their phone camera to open the upload page.</li>
                <li><strong className="text-primary">Upload.</strong> Guests select their photos and send them to that ceremony&apos;s album without signing in.</li>
              </ol>
              <p className="mt-space-sm text-sm text-secondary">Organizers share a separate private link for viewing the gallery.</p>
            </div>
            <div className="mt-space-md rounded-lg overflow-hidden relative group">
              <Image alt="An Indian couple smiling together in wedding attire" src={portrait} className="w-full h-44 object-cover object-center group-hover:scale-105 transition-transform duration-500" sizes="(min-width: 1024px) 50vw, 100vw" />
              <div className="absolute inset-0 bg-linear-to-t from-inverse-surface/80 via-transparent to-transparent flex items-end p-3">
                <div className="text-on-primary">
                  <span className="text-[10px] font-mono uppercase bg-primary/80 px-1.5 py-0.5 rounded-sm">Muhurtham Ceremony</span>
                  <p className="text-[12px] font-medium mt-1">Sample gallery · 148 guest photos</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function PlanningBenefits() {
  return (
    <section id="why-mmm" className="w-full py-space-xl bg-surface-container-low/60 scroll-mt-24">
      <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin">
        <div className="text-center max-w-2xl mx-auto mb-space-xl">
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-semibold">The MMM Difference</span>
          <h2 className="font-headline-lg text-headline-lg font-bold text-on-surface mt-1">Less coordination stress. More room to celebrate.</h2>
          <p className="font-body-lg text-body-lg text-secondary mt-2">Designed with rigorous clarity to protect couples and families from operational burnout.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-space-lg">
          <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-xs">
            <div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-primary mb-space-sm">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">roofing</span>
            </div>
            <h3 className="font-headline-sm text-[17px] font-bold text-on-surface">One Organized Home</h3>
            <p className="font-body-md text-body-md text-secondary mt-space-xs">A singular, tranquil source of truth replacing messy spreadsheets and scattered chat groups.</p>
          </div>
          <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-xs">
            <div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-primary mb-space-sm">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">diversity_3</span>
            </div>
            <h3 className="font-headline-sm text-[17px] font-bold text-on-surface">Family-First Collaboration</h3>
            <p className="font-body-md text-body-md text-secondary mt-space-xs">Invite family members as organizers and plan together in a shared workspace.</p>
          </div>
          <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-xs">
            <div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-primary mb-space-sm">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">visibility</span>
            </div>
            <h3 className="font-headline-sm text-[17px] font-bold text-on-surface">Total Financial Visibility</h3>
            <p className="font-body-md text-body-md text-secondary mt-space-xs">See what’s paid, what’s outstanding, and who paid each expense.</p>
          </div>
          <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-xs">
            <div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-primary mb-space-sm">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">touch_app</span>
            </div>
            <h3 className="font-headline-sm text-[17px] font-bold text-on-surface">Zero Guest Friction</h3>
            <p className="font-body-md text-body-md text-secondary mt-space-xs">Guests can open their invitation from email or WhatsApp and RSVP without an account.</p>
          </div>
          <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-xs">
            <div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-primary mb-space-sm">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">layers</span>
            </div>
            <h3 className="font-headline-sm text-[17px] font-bold text-on-surface">Multi-Event Rigor</h3>
            <p className="font-body-md text-body-md text-secondary mt-space-xs">Effortlessly coordinate distinct ceremonies, venues, and guest subsets in one flow.</p>
          </div>
          <div className="p-space-lg rounded-xl bg-surface-container-lowest shadow-xs">
            <div className="w-9 h-9 rounded-lg bg-surface-container flex items-center justify-center text-primary mb-space-sm">
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">savings</span>
            </div>
            <h3 className="font-headline-sm text-[17px] font-bold text-on-surface">Completely Free</h3>
            <p className="font-body-md text-body-md text-secondary mt-space-xs">Full workspace capabilities are free forever—no paywalls, hidden tiers, or intrusive ads.</p>
          </div>
        </div>
      </div>
    </section>
  );
}

export function HomepageFaq() {
  return (
    <section id="faq" className="w-full py-space-xl scroll-mt-24">
      <div className="max-w-[880px] mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin">
        <div className="text-center mb-space-xl">
          <span className="font-label-sm text-label-sm uppercase tracking-wider text-primary font-semibold">Answers</span>
          <h2 className="font-headline-lg text-headline-lg font-bold text-on-surface mt-1">Frequently Asked Questions</h2>
          <p className="font-body-lg text-body-lg text-secondary mt-2">Everything you need to know about setting up your wedding workspace.</p>
        </div>
        <div id="faq-accordion" className="space-y-space-sm">
          <details open className="bg-surface-container-lowest rounded-xl shadow-xs overflow-hidden transition-colors group">
            <summary className="w-full p-space-lg flex items-center justify-between text-left cursor-pointer list-none focus-visible:outline-2 focus-visible:outline-inset [&::-webkit-details-marker]:hidden">
              <span className="font-headline-sm text-[17px] font-semibold text-on-surface">Is Make My Marriage really free to use?</span>
              <span className="material-symbols-outlined text-secondary transition-transform duration-200 group-open:rotate-180" aria-hidden="true">expand_more</span>
            </summary>
            <div className="px-space-lg pb-space-lg font-body-md text-body-md text-secondary">Yes, completely. All core wedding planning tools—schedules, guest management, and expense tracking—are 100% free with no hidden paywalls.</div>
          </details>
          <details className="bg-surface-container-lowest rounded-xl shadow-xs overflow-hidden transition-colors group">
            <summary className="w-full p-space-lg flex items-center justify-between text-left cursor-pointer list-none focus-visible:outline-2 focus-visible:outline-inset [&::-webkit-details-marker]:hidden">
              <span className="font-headline-sm text-[17px] font-semibold text-on-surface">Can multiple family members help manage a wedding?</span>
              <span className="material-symbols-outlined text-secondary transition-transform duration-200 group-open:rotate-180" aria-hidden="true">expand_more</span>
            </summary>
            <div className="px-space-lg pb-space-lg font-body-md text-body-md text-secondary">Yes. Admins can invite organizers and manage membership. Admins and Managers can both plan the wedding and see its expenses.</div>
          </details>
          <details className="bg-surface-container-lowest rounded-xl shadow-xs overflow-hidden transition-colors group">
            <summary className="w-full p-space-lg flex items-center justify-between text-left cursor-pointer list-none focus-visible:outline-2 focus-visible:outline-inset [&::-webkit-details-marker]:hidden">
              <span className="font-headline-sm text-[17px] font-semibold text-on-surface">Do our guests need to download an app or create an account?</span>
              <span className="material-symbols-outlined text-secondary transition-transform duration-200 group-open:rotate-180" aria-hidden="true">expand_more</span>
            </summary>
            <div className="px-space-lg pb-space-lg font-body-md text-body-md text-secondary">No. Guests open the invitation link from email or WhatsApp and respond on the invitation page. They can accept or decline and enter their headcount if attending.</div>
          </details>
          <details className="bg-surface-container-lowest rounded-xl shadow-xs overflow-hidden transition-colors group">
            <summary className="w-full p-space-lg flex items-center justify-between text-left cursor-pointer list-none focus-visible:outline-2 focus-visible:outline-inset [&::-webkit-details-marker]:hidden">
              <span className="font-headline-sm text-[17px] font-semibold text-on-surface">Can I invite different guest families to different events?</span>
              <span className="material-symbols-outlined text-secondary transition-transform duration-200 group-open:rotate-180" aria-hidden="true">expand_more</span>
            </summary>
            <div className="px-space-lg pb-space-lg font-body-md text-body-md text-secondary">Yes. Each household only sees and responds to the specific ceremonies they have been invited to.</div>
          </details>
          <details className="bg-surface-container-lowest rounded-xl shadow-xs overflow-hidden transition-colors group">
            <summary className="w-full p-space-lg flex items-center justify-between text-left cursor-pointer list-none focus-visible:outline-2 focus-visible:outline-inset [&::-webkit-details-marker]:hidden">
              <span className="font-headline-sm text-[17px] font-semibold text-on-surface">How does expense tracking work?</span>
              <span className="material-symbols-outlined text-secondary transition-transform duration-200 group-open:rotate-180" aria-hidden="true">expand_more</span>
            </summary>
            <div className="px-space-lg pb-space-lg font-body-md text-body-md text-secondary">Record each expense as paid or unpaid. For a paid expense, record who paid it. You can optionally link an expense to a ceremony or vendor.</div>
          </details>
          <details className="bg-surface-container-lowest rounded-xl shadow-xs overflow-hidden transition-colors group">
            <summary className="w-full p-space-lg flex items-center justify-between text-left cursor-pointer list-none focus-visible:outline-2 focus-visible:outline-inset [&::-webkit-details-marker]:hidden">
              <span className="font-headline-sm text-[17px] font-semibold text-on-surface">Can guests upload photographs from each event?</span>
              <span className="material-symbols-outlined text-secondary transition-transform duration-200 group-open:rotate-180" aria-hidden="true">expand_more</span>
            </summary>
            <div className="px-space-lg pb-space-lg font-body-md text-body-md text-secondary">Yes. Each ceremony album can have its own upload QR code or link. Guests open it on their phone, choose their photos, and upload without an account. A separate private link lets guests view the gallery.</div>
          </details>
        </div>
      </div>
    </section>
  );
}


export function ClosingCallToAction() {
  return (
    <section className="w-full py-space-xl bg-inverse-surface text-inverse-on-surface relative overflow-hidden">
      <div className="absolute -bottom-24 right-0 w-[500px] h-[300px] bg-primary/10 blur-3xl pointer-events-none rounded-full" />
      <div className="max-w-[1440px] mx-auto px-margin-mobile md:px-margin-tablet lg:px-margin relative z-10 text-center">
        <div className="max-w-3xl mx-auto flex flex-col items-center">
          <span className="font-label-sm text-label-sm uppercase tracking-widest text-primary-fixed font-semibold mb-space-sm">A Fresh Start to Planning</span>
          <h2 className="font-headline-lg text-display-mobile md:text-headline-lg font-bold text-on-primary tracking-tight">Your celebration deserves a simpler way to plan.</h2>
          <p className="font-body-lg text-body-lg text-outline-variant mt-space-md max-w-xl">Bring every detail and everyone involved into one organized, calm workspace. Start planning today with complete family peace of mind.</p>
          <div className="mt-space-xl">
            <Link href="/register" className="inline-flex items-center justify-center gap-space-xs px-space-xl py-4 rounded-lg bg-primary-container text-on-primary font-headline-sm text-[16px] font-bold hover:bg-primary transition-all shadow-xl hover:scale-[1.02]">
              <span>Start Planning Free</span>
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">arrow_forward</span>
            </Link>
          </div>
          <p className="mt-space-lg font-body-sm text-body-sm text-outline-variant flex items-center justify-center gap-space-sm flex-wrap">
            <span>Free forever</span>
            <span className="inline-block w-1 h-1 rounded-full bg-outline" />
            <span>One shared wedding workspace</span>
            <span className="inline-block w-1 h-1 rounded-full bg-outline" />
            <span>Collaborative for families</span>
          </p>
        </div>
      </div>
    </section>
  );
}
