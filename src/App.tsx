import portfolioJson from './data/portfolio.json';
import { PortfolioData } from './types/portfolio';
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
    <div className="min-h-screen bg-[#0C0C0C] text-white font-sans flex flex-col">
      <Navbar
        logoText={portfolio.profile.logoText}
        items={portfolio.navigation}
      />

      <main className="flex-1">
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
    </div>
  );
}

export default App;
