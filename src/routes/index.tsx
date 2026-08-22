import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowDown, ArrowRight, Award, Bell, Building2, Check, ChevronRight, CircleDot,
  Github, GraduationCap, Linkedin, Mail, MapPin, Menu, Radio, ShieldCheck, Users,
  Wifi, X,
} from "lucide-react";
import { useState } from "react";
import type { LucideIcon } from "lucide-react";

import ringHero from "@/assets/aura-ring-hero.jpg";
import attendanceImage from "@/assets/campus-attendance.jpg";
import safetyImage from "@/assets/campus-safety.jpg";
import demoPoster from "@/assets/aura-ring-demo-poster.jpg";
import meghashriPortrait from "@/assets/meghashri-chandrasekaran.jpeg";
import poornimaPortrait from "@/assets/poornima-s.jpeg";
import nishikaPortrait from "@/assets/nishika-m.jpeg";
import { Button } from "@/components/ui/button";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Aura Ring AI | Smart Campus Wearable" },
      { name: "description", content: "Aura Ring AI combines automated classroom attendance and emergency SOS in one student-focused smart wearable." },
      { property: "og:title", content: "Aura Ring AI | Smart Attendance. Instant Safety." },
      { property: "og:description", content: "A prototype-stage smart wearable built for safer, smarter campuses." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const nav = [
  ["Home", "home"], ["Problem", "problem"], ["Solution", "solution"],
  ["How It Works", "how-it-works"], ["Business", "business"], ["Market", "market"],
  ["Team", "team"], ["Vision", "vision"],
];

const attendanceSteps = ["Wear Ring", "Enter Classroom", "IoT Receiver Detects Ring", "Student Identity Verified", "Attendance Marked: PRESENT"];
const sosSteps = ["Press SOS Button 3 Times", "SOS Activated", "Emergency Alert Sent", "Location Shared", "Emergency Contacts Notified", "Assistance"];

function Logo() {
  return <a href="#home" className="flex shrink-0 items-center gap-2.5" aria-label="Aura Ring AI home"><span className="logo-ring" /><span className="font-display text-base font-bold sm:text-lg">Aura Ring AI</span></a>;
}

function Navbar() {
  const [open, setOpen] = useState(false);
  return <header className="fixed inset-x-0 top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl">
    <div className="mx-auto grid h-18 max-w-7xl grid-cols-[minmax(0,1fr)_auto] items-center gap-4 px-5 lg:flex lg:justify-between lg:px-8">
      <Logo />
      <nav className="hidden items-center gap-5 xl:flex" aria-label="Main navigation">{nav.map(([label,id]) => <a key={id} href={`#${id}`} className="text-xs font-medium text-muted-foreground transition-colors hover:text-foreground">{label}</a>)}</nav>
      <div className="flex shrink-0 items-center gap-2">
        <Button asChild className="hidden sm:inline-flex"><a href="#solution">Explore Aura Ring AI</a></Button>
        <Button variant="ghost" size="icon" className="xl:hidden" onClick={() => setOpen(!open)} aria-label="Toggle menu">{open ? <X /> : <Menu />}</Button>
      </div>
    </div>
    {open && <nav className="grid border-t border-border bg-background px-5 py-4 xl:hidden" aria-label="Mobile navigation">{nav.map(([label,id]) => <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="border-b border-border py-3 text-sm text-muted-foreground last:border-0">{label}</a>)}</nav>}
  </header>;
}

function SectionHeader({ eyebrow, title, text, center = false }: { eyebrow: string; title: string; text?: string; center?: boolean }) {
  return <div className={center ? "mx-auto mb-14 max-w-3xl text-center" : "mb-14 max-w-3xl"}>
    <p className="mb-4 text-xs font-bold uppercase text-primary">{eyebrow}</p>
    <h2 className="font-display text-3xl font-bold leading-tight sm:text-5xl">{title}</h2>
    {text && <p className="mt-5 text-base leading-7 text-muted-foreground sm:text-lg">{text}</p>}
  </div>;
}

function Flow({ steps, alert = false }: { steps: string[]; alert?: boolean }) {
  return <div className="grid gap-2 md:grid-cols-[repeat(var(--flow-count),minmax(0,1fr))]" style={{ "--flow-count": steps.length } as React.CSSProperties}>
    {steps.map((step, i) => <div key={step} className="grid grid-cols-[1fr_auto] items-center gap-2 md:flex md:min-w-0">
      <div className={`flex min-h-24 w-full items-center rounded-xl border p-4 ${alert && i === 1 ? "border-danger/40 bg-danger/10" : "border-border bg-card"}`}><div><span className="mb-2 block text-xs font-bold text-primary">{String(i + 1).padStart(2,"0")}</span><span className="text-sm font-semibold leading-tight">{step}</span></div></div>
      {i < steps.length - 1 && <ChevronRight className="size-4 shrink-0 rotate-90 text-muted-foreground md:rotate-0" />}
    </div>)}
  </div>;
}

function Index() {
  return <div className="min-h-screen overflow-hidden bg-background text-foreground"><Navbar /><main>
    <section id="home" className="relative flex min-h-[94svh] items-center border-b border-border px-5 pb-16 pt-28 lg:px-8">
      <div className="mx-auto grid w-full max-w-7xl items-center gap-12 lg:grid-cols-[1.02fr_.98fr]">
        <div className="animate-enter">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3 py-1.5 text-xs font-bold uppercase text-primary"><span className="size-2 animate-pulse rounded-full bg-primary" /> Prototype Stage · 2026</div>
          <h1 className="font-display text-5xl font-bold leading-[1.04] sm:text-6xl lg:text-7xl">Smart Attendance.<br />Instant Safety.<br /><span className="text-primary">One Ring.</span></h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-muted-foreground">Aura Ring AI is a student-focused smart wearable that automates classroom attendance and enables instant emergency SOS assistance through a single ring.</p>
          <p className="mt-3 font-medium">Built for safer, smarter campuses.</p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row"><Button asChild size="lg" variant="light"><a href="#solution">Explore the Solution <ArrowRight className="size-4" /></a></Button><Button asChild size="lg" variant="outline"><a href="#how-it-works">See How It Works</a></Button></div>
          <div className="mt-11 grid max-w-md grid-cols-2 divide-x divide-border"><div className="pr-6"><span className="text-xs font-bold uppercase text-muted-foreground">Feature 01</span><p className="mt-1 font-semibold">Automated Attendance</p></div><div className="pl-6"><span className="text-xs font-bold uppercase text-muted-foreground">Feature 02</span><p className="mt-1 font-semibold">Emergency SOS</p></div></div>
        </div>
        <div className="relative animate-enter [animation-delay:120ms]"><div className="product-halo" /><div className="overflow-hidden rounded-3xl border border-border bg-card"><img src={ringHero} width={1200} height={1200} alt="Concept render of the Aura Ring AI titanium smart ring" className="aspect-square w-full object-cover" /><div className="absolute bottom-5 left-5 right-5 grid grid-cols-2 gap-2 rounded-xl border border-border bg-background/80 p-3 backdrop-blur-xl"><span className="flex items-center gap-2 text-xs font-semibold"><Wifi className="size-4 text-primary" /> Attendance ready</span><span className="flex items-center justify-end gap-2 text-xs font-semibold"><ShieldCheck className="size-4 text-primary" /> SOS enabled</span></div></div></div>
      </div><a href="#problem" aria-label="Scroll to problem" className="absolute bottom-5 left-1/2 hidden -translate-x-1/2 animate-bounce text-muted-foreground md:block"><ArrowDown className="size-5" /></a>
    </section>

    <section id="problem" className="section bg-surface"><div className="container"><SectionHeader eyebrow="01 · The Problem" title="Two Everyday Campus Problems. One Better Approach." center />
      <div className="grid gap-6 md:grid-cols-2">{[
        ["01","Manual Attendance","Traditional attendance processes can consume valuable classroom time, require manual effort, and create opportunities for errors or proxy attendance.",attendanceImage,"Indian college classroom during manual attendance"],
        ["02","Emergency Accessibility","During an emergency, reaching for a smartphone and navigating an app may not always be convenient. Students need a simple way to trigger an alert and share their location.",safetyImage,"Student on an Indian college campus walkway"],
      ].map(([n,t,d,img,alt]) => <article key={t} className="group overflow-hidden rounded-2xl border border-border bg-card"><img src={img} width={1000} height={700} loading="lazy" alt={alt} className="aspect-[16/9] w-full object-cover grayscale-[25%] transition duration-500 group-hover:grayscale-0 group-hover:scale-[1.02]" /><div className="p-7 sm:p-9"><span className="text-sm font-bold text-primary">{n}</span><h3 className="mt-3 text-2xl font-bold">{t}</h3><p className="mt-4 leading-7 text-muted-foreground">{d}</p></div></article>)}</div>
      <p className="mx-auto mt-14 max-w-3xl text-center text-xl font-medium leading-8">Students need a simpler way to manage everyday attendance and access emergency assistance when it matters most.</p>
    </div></section>

    <section id="solution" className="section"><div className="container"><SectionHeader eyebrow="02 · The Solution" title="Introducing Aura Ring AI" text="Aura Ring AI combines automated classroom attendance and emergency SOS assistance into one compact student-focused wearable." />
      <div className="grid gap-6 lg:grid-cols-2">
        <article className="solution-card bg-primary text-primary-foreground"><Radio className="size-8" /><p className="mt-10 text-xs font-bold uppercase opacity-70">Automated Attendance</p><h3 className="mt-3 text-3xl font-bold">Walk in. Get marked present.</h3><p className="mt-5 max-w-lg leading-7 opacity-85">The smart ring carries a unique student identity. When the student enters a classroom, an IoT receiver detects the ring wirelessly, verifies the student identity, and records attendance automatically.</p><div className="mt-10 rounded-xl border border-primary-foreground/20 bg-primary-foreground/10 p-5"><div className="flex items-center justify-between text-xs"><span>Student Identified</span><span className="font-bold">PRESENT</span></div><div className="mt-3 h-1.5 overflow-hidden rounded-full bg-primary-foreground/15"><div className="h-full w-full animate-pulse bg-primary-foreground" /></div></div></article>
        <article className="solution-card border border-border bg-card"><Bell className="size-8 text-danger" /><p className="mt-10 text-xs font-bold uppercase text-primary">Emergency SOS</p><h3 className="mt-3 text-3xl font-bold">Three presses. Immediate alert.</h3><p className="mt-5 max-w-lg leading-7 text-muted-foreground">The student presses the physical SOS button on the ring three times quickly. The connected system activates an emergency alert, shares the user's location, and notifies designated emergency contacts.</p><div className="mt-10 rounded-xl border border-danger/30 bg-danger/10 p-5"><p className="flex items-center gap-2 text-sm font-semibold text-danger"><span className="size-2 animate-pulse rounded-full bg-danger" /> SOS protocol ready</p><p className="mt-2 text-xs text-muted-foreground">Location and contact alerts activate after the trigger is confirmed.</p></div></article>
      </div>
    </div></section>

    <section id="how-it-works" className="section bg-surface"><div className="container"><SectionHeader eyebrow="03 · How It Works" title="Simple interactions. Connected workflows." text="The concept pairs a wearable identity and physical SOS input with campus receivers and a secure digital system." />
      <div className="space-y-16"><div><h3 className="mb-7 text-xl font-bold">Attendance Workflow</h3><Flow steps={attendanceSteps} /><div className="mt-7 grid gap-6 lg:grid-cols-[1fr_1.2fr]"><div className="wireless-stage"><div className="ring-mini" /><div className="signal signal-1" /><div className="signal signal-2" /><div className="receiver"><Wifi className="size-6" /></div><p>Wireless detection concept</p></div><StatusPanel /></div></div>
      <div><h3 className="mb-7 text-xl font-bold">SOS Workflow</h3><Flow steps={sosSteps} alert /><div className="mt-7 grid gap-6 md:grid-cols-2"><div className="rounded-2xl border border-danger/30 bg-card p-6"><p className="text-xs font-bold uppercase text-danger">Emergency notification</p><div className="mt-6 flex gap-4"><div className="grid size-12 shrink-0 place-items-center rounded-full bg-danger/15"><Bell className="text-danger" /></div><div><h4 className="font-bold">SOS alert activated</h4><p className="mt-1 text-sm text-muted-foreground">Location shared with designated emergency contacts.</p></div></div></div><div className="map-grid relative min-h-44 overflow-hidden rounded-2xl border border-border bg-card"><div className="absolute inset-0 grid place-items-center"><span className="grid size-12 place-items-center rounded-full bg-primary shadow-aura"><MapPin className="text-primary-foreground" /></span></div><p className="absolute bottom-4 left-4 text-xs font-semibold text-muted-foreground">Illustrative location view</p></div></div></div></div>
    </div></section>

    <section className="section"><div className="container"><SectionHeader eyebrow="04 · Product Demo" title="See Aura Ring AI in Action" text="From automated classroom attendance to emergency SOS assistance, experience how one wearable can support smarter and safer campuses." /><div className="overflow-hidden rounded-2xl border border-border bg-card shadow-aura"><video className="aspect-video w-full bg-background object-cover" controls preload="none" poster={demoPoster} aria-label="Aura Ring AI product demonstration"><source src="/assets/aura-ring-demo.mp4" type="video/mp4" />Your browser does not support HTML5 video.</video></div></div></section>

    <section className="section bg-surface"><div className="container"><SectionHeader eyebrow="05 · Why Aura Ring AI" title="One Wearable. Two Everyday Needs." text="Existing solutions often address attendance and safety separately. Aura Ring AI brings both workflows into one student-focused wearable." center /><div className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-5">{[["Automated","Attendance happens without manual scanning."],["Convenient","Students do not need to take out their phones for attendance."],["Accessible","Emergency SOS can be triggered directly from the ring."],["Connected","Attendance and emergency workflows connect with a digital backend."],["Scalable","Designed for colleges, with potential for wider institutions."]].map(([t,d]) => <article key={t} className="bg-card p-6"><Check className="size-5 text-primary" /><h3 className="mt-8 font-bold">{t}</h3><p className="mt-2 text-sm leading-6 text-muted-foreground">{d}</p></article>)}</div></div></section>

    <section className="section"><div className="container"><SectionHeader eyebrow="06 · Target Customers" title="Built for the Campus Ecosystem" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{([[GraduationCap,"Students","Primary users of Aura Ring AI."],[Building2,"Colleges & Universities","Primary institutional customers and buyers."],[Users,"Faculty & Administration","Users of the attendance and management dashboard."],[ShieldCheck,"Parents / Emergency Contacts","Potential recipients of emergency notifications."]] as [LucideIcon, string, string][]).map(([Icon,t,d]) => <article key={t} className="rounded-2xl border border-border bg-card p-7"><Icon className="size-7 text-primary" /><h3 className="mt-8 text-lg font-bold">{t}</h3><p className="mt-2 text-sm text-muted-foreground">{d}</p></article>)}</div>
      <div className="mt-10 rounded-2xl border border-primary/20 bg-primary/5 p-7"><div className="grid items-center gap-4 text-center sm:grid-cols-[1fr_auto_1fr_auto_1fr]"><strong>Institution</strong><ArrowRight className="mx-auto rotate-90 text-primary sm:rotate-0" /><strong>Aura Ring AI System</strong><ArrowRight className="mx-auto rotate-90 text-primary sm:rotate-0" /><strong>Students</strong></div><div className="mt-7 grid gap-3 border-t border-border pt-6 text-sm sm:grid-cols-3"><p><span className="text-muted-foreground">User:</span> Student</p><p><span className="text-muted-foreground">Buyer:</span> Educational Institution</p><p><span className="text-muted-foreground">Decision Maker:</span> College Management / Administration</p></div></div>
    </div></section>

    <section id="business" className="section bg-surface"><div className="container"><SectionHeader eyebrow="07 · Business Model" title="A Sustainable Business Model" text="Aura Ring AI follows a B2B2C business model built around transactional and recurring institutional revenue." center /><div className="grid gap-5 lg:grid-cols-3">{[
      ["01","Smart Ring Sales","₹1,000 / Ring","One-time revenue from smart ring sales to institutions or students."],
      ["02","Institutional Setup","One-time setup","IoT receiver installation, classroom configuration, student registration, and backend/system setup."],
      ["03","Annual Software Subscription","Recurring","Attendance dashboard, student management, attendance analytics, SOS management, and administrative features."],
    ].map(([n,t,v,d]) => <article key={t} className="rounded-2xl border border-border bg-card p-7"><span className="text-sm font-bold text-primary">{n}</span><h3 className="mt-6 text-xl font-bold">{t}</h3><p className="mt-3 text-3xl font-bold">{v}</p><p className="mt-5 text-sm leading-6 text-muted-foreground">{d}</p>{n === "01" && <p className="mt-5 border-t border-border pt-4 text-xs text-muted-foreground">Indicative pricing; final pricing will be validated after hardware and manufacturing cost analysis.</p>}</article>)}</div><div className="mt-8 flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-border bg-card p-6 text-sm font-bold"><span>Ring Sales</span><span className="text-primary">+</span><span>Setup Fee</span><span className="text-primary">+</span><span>Annual Subscription</span><ArrowRight className="text-primary" /><span>Recurring + Transactional Revenue</span></div></div></section>

    <section className="section"><div className="container"><SectionHeader eyebrow="08 · Go-to-Market" title="From One Pilot to Smarter Campuses" text="A measured rollout focused on proving the workflow before expanding deployment." />
      <Flow steps={["College Outreach","Product Demonstration","Pilot Deployment","Feedback & Validation","Institutional Purchase","Annual Subscription","Campus Expansion","Multi-College Scale"]} />
      <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-4">{[["Phase 1 — Pilot","Start with one department or selected classrooms in a college."],["Phase 2 — Validation","Measure attendance performance, faculty and student feedback, administrative usability, and SOS workflow experience."],["Phase 3 — Institutional Adoption","Convert successful pilots into institution-wide deployments."],["Phase 4 — Expansion","Department → College → Multiple Colleges → South India → Pan India"]].map(([t,d]) => <article key={t} className="border-l-2 border-primary pl-5"><h3 className="font-bold">{t}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{d}</p></article>)}</div>
      <div className="mt-12 grid gap-6 border-t border-border pt-10 lg:grid-cols-2"><div><h3 className="font-bold">Marketing channels</h3><div className="mt-4 flex flex-wrap gap-2">{["Direct college outreach","Campus demonstrations","Startup competitions","Entrepreneurship events","LinkedIn","Instagram","Product demo videos","Institutional partnerships"].map(x => <span key={x} className="rounded-full border border-border bg-card px-3 py-2 text-xs text-muted-foreground">{x}</span>)}</div></div><blockquote className="rounded-xl bg-primary p-6 text-lg font-semibold text-primary-foreground">“Automated attendance. Instant emergency assistance. One wearable for smarter campuses.”</blockquote></div>
    </div></section>

    <section id="market" className="section bg-surface"><div className="container"><SectionHeader eyebrow="09 · Market Potential" title="Designed to Scale Beyond One Campus" text="The initial target market is educational institutions in Tamil Nadu, followed by expansion across South India and eventually other regions of India." />
      <Flow steps={["Tamil Nadu Colleges","South India","Pan-India Colleges","Schools & Other Institutions","Smart Campus Ecosystems"]} />
    </div></section>

    <section className="section"><div className="container"><SectionHeader eyebrow="10 · Competitive Landscape" title="Where Aura Ring AI Fits" />
      <div className="overflow-x-auto rounded-2xl border border-border"><table className="w-full min-w-[760px] border-collapse text-left text-sm"><thead className="bg-card"><tr><th className="p-5">Capability</th>{["Traditional Attendance","Digital Attendance Systems","Safety Apps","Aura Ring AI"].map(x => <th key={x} className="p-5">{x}</th>)}</tr></thead><tbody>{[
        ["Attendance automation","Limited","Often","No","Planned"],["Phone-free interaction","Yes","Varies","No","Yes"],["Wearable form factor","No","Varies","No","Yes"],["Emergency SOS","No","No","Yes","Planned"],["Location sharing","No","No","Often","Planned"],["Institutional dashboard","Limited","Often","Varies","Planned"],
      ].map((r) => <tr key={r[0]} className="border-t border-border"><th className="p-5 font-medium">{r[0]}</th>{r.slice(1).map((v,i) => <td key={`${v}-${i}`} className={`p-5 ${i === 3 ? "bg-primary/5 font-semibold text-primary" : "text-muted-foreground"}`}>{v}</td>)}</tr>)}</tbody></table></div>
      <div className="mt-8 rounded-2xl border border-primary/20 bg-primary/5 p-7"><p className="text-xs font-bold uppercase text-primary">Our Differentiation</p><h3 className="mt-3 text-2xl font-bold">Attendance + Safety + Wearable + Institutional Connectivity</h3><p className="mt-3 text-muted-foreground">Aura Ring AI is positioned as a student-focused wearable that combines two everyday campus workflows within one ecosystem.</p></div>
    </div></section>

    <section className="section bg-surface"><div className="container"><SectionHeader eyebrow="11 · Technology & Implementation" title="How We Plan to Build It" text="This is an early-stage prototype and implementation roadmap—not a fully deployed commercial system." />
      <Flow steps={["Aura Ring","Wireless Detection / SOS Input","IoT / Connected System","Backend","Institution Dashboard / Mobile System"]} />
      <div className="mt-12 grid gap-5 md:grid-cols-3">{[["Hardware",["Smart ring","Physical SOS button","Wireless communication","IoT receiver"]],["Software",["Mobile application","Backend","Attendance database","Emergency notification system","Administrative dashboard"]],["Infrastructure",["Cloud/backend services","Location services","Institutional deployment"]]].map(([title,items]) => <article key={title as string} className="rounded-2xl border border-border bg-card p-7"><h3 className="text-xl font-bold">{title as string}</h3><ul className="mt-5 space-y-3">{(items as string[]).map(x => <li key={x} className="flex gap-2 text-sm text-muted-foreground"><CircleDot className="mt-0.5 size-4 shrink-0 text-primary" />{x}</li>)}</ul></article>)}</div>
    </div></section>

    <section id="team" className="section bg-surface"><div className="container"><SectionHeader eyebrow="12 · Team" title="Meet the Team" text="Building Aura Ring AI with a vision for smarter, safer campuses." />
      <article className="overflow-hidden rounded-2xl border border-primary/25 bg-card lg:grid lg:grid-cols-[.82fr_1.18fr]">
        <div className="min-h-80 overflow-hidden bg-surface lg:min-h-[38rem]"><img src={meghashriPortrait} width={768} height={1152} loading="lazy" alt="Meghashri Chandrasekaran, Founder and Product Lead" className="h-full w-full object-cover object-top transition duration-500 hover:scale-[1.015]" /></div>
        <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-14"><p className="text-xs font-bold uppercase text-primary">Founder & Product Lead</p><h3 className="mt-3 font-display text-3xl font-bold uppercase sm:text-4xl">Meghashri Chandrasekaran</h3><p className="mt-3 text-sm font-medium text-muted-foreground">B.Tech Information Technology · 2nd Year</p><div className="mt-7 space-y-4 leading-7 text-muted-foreground"><p>As the Founder and Product Lead of Aura Ring AI, Meghashri leads the team and drives the product vision, concept development, technology direction, prototype development, business planning, and overall execution of the venture.</p><p>She created Aura Ring AI with a vision to make traditional education systems more modern, intelligent, and connected, while also addressing the growing need for accessible student safety solutions.</p></div><div className="mt-8 flex w-fit items-center gap-3 rounded-xl border border-primary/30 bg-primary/10 px-4 py-3"><Award className="size-6 shrink-0 text-primary" /><div><p className="text-xs font-bold uppercase text-primary">Top 20 Finalist</p><p className="mt-0.5 text-xs text-muted-foreground">Startup / National Startup Event</p></div></div></div>
      </article>
      <div className="mt-6 grid gap-6 md:grid-cols-2">{[
        { name: "Poornima S", role: "Business Support", image: poornimaPortrait, description: "Supports the venture with business-related tasks, documentation, preparation of supporting materials, and organizing the tools and information required for the startup." },
        { name: "Nishika M", role: "Public Relations (PR)", image: nishikaPortrait, description: "Supports Aura Ring AI through public relations and external communication, while keeping track of relevant startup events, activities, opportunities, and ecosystem updates." },
      ].map(({name,role,image,description}) => <article key={name} className="grid overflow-hidden rounded-2xl border border-border bg-card sm:grid-cols-[.78fr_1.22fr]"><div className="min-h-72 overflow-hidden bg-surface"><img src={image} width={768} height={1152} loading="lazy" alt={`${name}, ${role}`} className="h-full w-full object-cover object-top transition duration-500 hover:scale-[1.025]" /></div><div className="flex flex-col justify-center p-7"><p className="text-xs font-bold uppercase text-primary">{role}</p><h3 className="mt-2 text-2xl font-bold uppercase">{name}</h3><p className="mt-3 text-sm font-medium text-muted-foreground">B.Tech Information Technology · 2nd Year<br />PS Engineering College</p><p className="mt-5 text-sm leading-6 text-muted-foreground">{description}</p></div></article>)}</div>
      <div className="mt-12 grid gap-8 border-t border-border pt-12 lg:grid-cols-[1fr_auto] lg:items-end"><div className="max-w-3xl"><p className="text-xs font-bold uppercase text-primary">Founder Story</p><h3 className="mt-3 font-display text-3xl font-bold">Why Aura Ring AI?</h3><p className="mt-5 leading-7 text-muted-foreground">Traditional education systems are increasingly moving toward smarter and more connected experiences. Aura Ring AI was created with the vision of making everyday campus processes more seamless through technology, while giving students a simple and accessible way to trigger emergency assistance when needed.</p></div><div><p className="mb-3 text-xs font-bold uppercase text-muted-foreground">Connect with Aura Ring AI</p><div className="flex flex-wrap gap-2"><Button asChild variant="outline"><a href="mailto:meghashrichandrasekaren@gmail.com"><Mail className="size-4" />Email</a></Button><Button asChild variant="outline"><a href="https://github.com/meghashrichandrasekaren-svg" target="_blank" rel="noreferrer"><Github className="size-4" />GitHub</a></Button><Button asChild variant="outline"><a href="https://www.linkedin.com/in/meghashri-chandrasekaren-854985378/" target="_blank" rel="noreferrer"><Linkedin className="size-4" />LinkedIn</a></Button></div></div></div>
    </div></section>

    <section id="vision" className="section"><div className="container"><SectionHeader eyebrow="13 · Future Vision" title="The Future of Smarter Campus Safety" />
      <div className="grid gap-5 md:grid-cols-4">{[["Today","Prototype-stage smart wearable"],["Next","Pilot deployment in selected college environments"],["Future","Institution-wide deployment"],["Long Term","A connected smart-campus ecosystem combining attendance, safety, and additional student-focused services."]].map(([t,d],i) => <article key={t} className="rounded-2xl border border-border bg-card p-7"><span className="text-5xl font-bold text-primary/20">0{i+1}</span><h3 className="mt-8 text-lg font-bold">{t}</h3><p className="mt-3 text-sm leading-6 text-muted-foreground">{d}</p></article>)}</div><p className="mx-auto mt-14 max-w-3xl text-center text-2xl font-semibold">One ring can become the starting point for a smarter, safer campus ecosystem.</p>
    </div></section>

    <section className="section pt-8"><div className="container"><div className="cta-panel px-6 py-16 text-center sm:px-12 sm:py-20"><h2 className="mx-auto max-w-3xl font-display text-4xl font-bold leading-tight sm:text-6xl">Ready to Make Campuses Smarter and Safer?</h2><p className="mt-6 text-lg text-primary-foreground/75">Aura Ring AI — Smart Attendance. Instant Safety. One Ring.</p><div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row"><Button asChild variant="light" size="lg"><a href="#solution">Explore the Product</a></Button><Button asChild variant="outline" size="lg" className="border-primary-foreground/25 text-primary-foreground hover:bg-primary-foreground/10"><a href="mailto:meghashrichandrasekaren@gmail.com">Contact the Team</a></Button></div></div></div></section>
  </main><Footer /></div>;
}

function StatusPanel() {
  return <div className="rounded-2xl border border-border bg-card p-6"><div className="flex items-center justify-between border-b border-border pb-4"><span className="text-xs font-bold uppercase text-muted-foreground">Classroom system</span><span className="flex items-center gap-2 text-xs font-semibold text-success"><span className="size-2 rounded-full bg-success" /> Online</span></div><div className="mt-6 grid gap-3 sm:grid-cols-3">{[["Student","Identified"],["Classroom","Detected"],["Attendance","PRESENT"]].map(([a,b]) => <div key={a} className="rounded-lg bg-surface p-4"><p className="text-xs text-muted-foreground">{a}</p><p className="mt-1 text-sm font-bold">{b}</p></div>)}</div></div>;
}

function Footer() {
  return <footer className="border-t border-border bg-surface px-5 py-14 lg:px-8"><div className="container grid gap-10 md:grid-cols-4"><div className="md:col-span-2"><Logo /><p className="mt-5 max-w-sm text-sm leading-6 text-muted-foreground">Smart Attendance. Instant Safety. One Ring.<br />Built for safer, smarter campuses.</p></div><div><h3 className="text-xs font-bold uppercase">Team</h3><ul className="mt-4 space-y-2 text-sm text-muted-foreground"><li>Meghashri Chandrasekaran</li><li>Poornima S</li><li>Nishika M</li></ul></div><div><h3 className="text-xs font-bold uppercase">Connect</h3><div className="mt-4 flex gap-2"><Button asChild variant="ghost" size="icon"><a href="mailto:meghashrichandrasekaren@gmail.com" aria-label="Email Aura Ring AI"><Mail className="size-4" /></a></Button><Button asChild variant="ghost" size="icon"><a href="https://github.com/meghashrichandrasekaren-svg" target="_blank" rel="noreferrer" aria-label="Aura Ring AI on GitHub"><Github className="size-4" /></a></Button><Button asChild variant="ghost" size="icon"><a href="https://www.linkedin.com/in/meghashri-chandrasekaren-854985378/" target="_blank" rel="noreferrer" aria-label="Meghashri Chandrasekaran on LinkedIn"><Linkedin className="size-4" /></a></Button></div></div></div><div className="container mt-12 flex flex-col justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row"><span>© 2026 Aura Ring AI</span><span>EUREKA! Road to Enterprise · E-Cell IIT Bombay NEC 2026</span></div></footer>;
}