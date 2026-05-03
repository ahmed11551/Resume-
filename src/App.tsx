/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Background } from './components/Background';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Experience } from './components/Experience';
import { TechStack } from './components/TechStack';
import { Contact } from './components/Contact';

export default function App() {
  return (
    <div className="relative selection:bg-neon-cyan selection:text-black">
      <Background />
      <Navbar />
      <main>
        <Hero />
        <About />
        <Experience />
        <TechStack />
        <Contact />
      </main>
    </div>
  );
}

