import { Hero } from '../components/hero/Hero';
import { ProofRail } from '../components/hero/ProofRail';
import { Systems } from '../components/systems/Systems';
import { Lab } from '../components/lab/Lab';
import { Journey } from '../components/journey/Journey';
import { Stack } from '../components/stack/Stack';
import { About } from '../components/about/About';
import { ContactPanel } from '../components/home/ContactPanel';

export function HomePage() {
  return (
    <>
      <Hero />
      <ProofRail />
      <Systems />
      <Lab />
      <Journey />
      <Stack />
      <About />
      <ContactPanel />
    </>
  );
}
