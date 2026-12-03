import { Experience } from './components/Experience';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { Stack } from './components/Stack';
import { Stats } from './components/Stats';
import { Wins } from './components/Wins';

export function App() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Stats />
        <Wins />
        <Projects />
        <Experience />
        <Stack />
      </main>
      <Footer />
    </>
  );
}
