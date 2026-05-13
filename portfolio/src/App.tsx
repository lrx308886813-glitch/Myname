import { Header, Hero } from './components/Header';
import { ProjectSection } from './components/ProjectCard';
import { Footer } from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-[#0a0e27]">
      <Header />
      <main>
        <Hero />
        <ProjectSection />
        <Footer />
      </main>
    </div>
  );
}

export default App;
