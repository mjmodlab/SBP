/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ValueProp } from './components/ValueProp';
import { Features } from './components/Features';
import { Steps } from './components/Steps';
import { Stats } from './components/Stats';
import { CTA } from './components/CTA';
import { Footer } from './components/Footer';
import { SupportChat } from './components/SupportChat';

export default function App() {
  return (
    <main className="min-h-screen bg-white font-sans selection:bg-brand-pink-100 selection:text-brand-blue-900">
      <Header />
      <Hero />
      <ValueProp />
      <Stats />
      <Features />
      <Steps />
      <CTA />
      <Footer />
      <SupportChat />
    </main>
  );
}
