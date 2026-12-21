import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import Hero from "@/components/sections/Hero";
import Library from "@/components/sections/Library";
import Moment from "@/components/sections/Moment";
import Steps from "@/components/sections/Steps";
import Faq from "@/components/sections/Faq";

// The marketing homepage, hidden for now: no route renders it, and the hook library is at "/" instead.
// To bring it back, render it from app/page.tsx, move app/(library)/page.tsx to app/(library)/hooks/page.tsx,
// set the hook collection's path to "/hooks" (lib/library.ts) and undo the redirects in next.config.ts.
export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main id="top">
        <Hero />
        <Library />
        <Moment />
        <Steps />
        <Faq />
      </main>
      <SiteFooter />
    </>
  );
}
