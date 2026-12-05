import { Hero } from '../components/hero/Hero';
import { Systems } from '../components/systems/Systems';
import { Journey } from '../components/journey/Journey';
import { Stack } from '../components/stack/Stack';
import { Lab } from '../components/lab/Lab';
import { About } from '../components/about/About';
import { ContactPanel } from '../components/home/ContactPanel';
import { SectionDivider } from '../components/ui/Deco';

export function HomePage() {
  return (
    <>
      <Hero />
      <SectionDivider />
      <Systems />
      <SectionDivider />
      <Journey />
      <SectionDivider />
      <Stack />
      <SectionDivider />
      <Lab />
      <SectionDivider />
      <About />
      <SectionDivider />
      <ContactPanel />
    </>
  );
}
