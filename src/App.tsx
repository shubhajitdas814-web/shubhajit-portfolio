import { MotionConfig } from 'framer-motion';
import portfolioJson from './data/portfolio.json';
import { PortfolioData } from './types/portfolio';
import { AmbientBackground } from './components/AmbientBackground';
import { MouseGlow } from './components/MouseGlow';
import { PageLoader } from './components/PageLoader';
import { ScrollProgress } from './components/ScrollProgress';
import { BackToTop } from './components/BackToTop';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Education } from './components/Education';
import { Skills } from './components/Skills';
import { FeaturedProject } from './components/FeaturedProject';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';

const portfolio = portfolioJson as PortfolioData;

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#0C0C0C] text-white font-sans flex flex-col">
        <PageLoader tagline={portfolio.profile.tagline} />
        <AmbientBackground />
        <MouseGlow />
        <ScrollProgress />

        <Navbar
          logoText={portfolio.profile.logoText}
          items={portfolio.navigation}
        />

        <main className="relative z-10 flex-1">
          <Hero profile={portfolio.profile} social={portfolio.social} />
          <About profile={portfolio.profile} />
          <Education
            heading={portfolio.education.heading}
            items={portfolio.education.items}
          />
          <Skills
            heading={portfolio.skills.heading}
            subtitle={portfolio.skills.subtitle}
            categories={portfolio.skills.categories}
          />
          <FeaturedProject
            heading={portfolio.projects.heading}
            subtitle={portfolio.projects.subtitle}
            projects={portfolio.projects.items}
          />
          <Achievements
            heading={portfolio.achievements.heading}
            emptyMessage={portfolio.achievements.emptyMessage}
            items={portfolio.achievements.items}
          />
          <Contact contact={portfolio.contact} social={portfolio.social} />
        </main>

        <Footer
          fullName={portfolio.profile.fullName}
          tagline={portfolio.profile.tagline}
          navItems={portfolio.footerNavigation}
          social={portfolio.social}
          copyright={portfolio.footer.copyright}
        />

        <BackToTop />
      </div>
    </MotionConfig>
  );
}

export default App;
