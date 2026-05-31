import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import { Objectives, Problem, Solution } from './components/Sections1';
import { TechStack, Applications, FutureScope } from './components/Sections2';
import { Team, Footer } from './components/Team';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F8FAFC] text-slate-700 antialiased">
      <Navbar />
      <main>
        <Hero />
        <About />
        <Objectives />
        <Problem />
        <Solution />
        <TechStack />
        <Applications />
        <FutureScope />
        <Team />
      </main>
      <Footer />
    </div>
  );
}
