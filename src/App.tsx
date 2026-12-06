import { About } from "./components/About";
import { GoldCursor } from "./components/GoldCursor";
import { Contact } from "./components/Contact";
import { Education } from "./components/Education";
import { Highlights } from "./components/Highlights";
import { Experience } from "./components/Experience";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { SelectedWork } from "./components/SelectedWork";
import { Services } from "./components/Services";
import { Skills } from "./components/Skills";
import { NonAcademicPage } from "./components/NonAcademicPage";
import { TranscriptPage } from "./components/TranscriptPage";
import { PageSeo } from "./components/PageSeo";
import { navItems } from "./data/profile";
import { useCopy } from "./i18n/useCopy";
import { useActiveSection } from "./hooks/useActiveSection";

const sectionIds = navItems.map((item) => item.id);

function pagePath() {
  return window.location.pathname.replace(/\/+$/, "") || "/";
}

export default function App() {
  const active = useActiveSection(sectionIds);
  const { ui, profile } = useCopy();
  const path = pagePath();
  const transcript = path === "/transkrip";
  const nonAcademic = path === "/transkrip-non-akademik";

  if (transcript || nonAcademic) {
    return (
      <div className="min-h-screen bg-night text-white">
        <PageSeo />
        <GoldCursor />
        <a
          href={nonAcademic ? "#non-akademik" : "#transkrip"}
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-gold focus:px-3 focus:py-2 focus:text-ink"
        >
          {ui.skipToContent}
        </a>
        <Header active="" />
        {nonAcademic ? <NonAcademicPage /> : <TranscriptPage />}
        <footer className="border-t border-white/10 px-5 py-8 text-center text-xs text-muted">
          © {new Date().getFullYear()} {profile.name}
        </footer>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-night text-white">
      <PageSeo />
      <GoldCursor />
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:rounded-md focus:bg-gold focus:px-3 focus:py-2 focus:text-ink"
      >
        {ui.skipToContent}
      </a>
      <Header active={active} />
      <main>
        <Hero />
        <About />
        <Experience />
        <Services />
        <Skills />
        <SelectedWork />
        <Education />
        <Highlights />
        <Contact />
      </main>
      <footer className="border-t border-white/10 px-5 py-8 text-center text-xs text-muted">
        © {new Date().getFullYear()} {profile.name}
      </footer>
    </div>
  );
}
