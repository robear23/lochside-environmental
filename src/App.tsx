import { LazyMotion, domAnimation } from 'framer-motion';
import { Header } from './components/sections/Header';
import { Hero } from './components/sections/Hero';
import { Mission } from './components/sections/Mission';
import { OurWork } from './components/sections/OurWork';
import { BeforeAfter } from './components/sections/BeforeAfter';
import { WhyGetInvolved } from './components/sections/WhyGetInvolved';
import { WhereWeWork } from './components/sections/WhereWeWork';
import { GetInvolved } from './components/sections/GetInvolved';
import { Support } from './components/sections/Support';
import { Footer } from './components/sections/Footer';

function App() {
  return (
    <LazyMotion features={domAnimation}>
      <div className="min-h-screen bg-white">
        <Header />
        <main>
          <Hero />
          <Mission />
          <OurWork />
          <BeforeAfter />
          <WhyGetInvolved />
          <WhereWeWork />
          <GetInvolved />
          <Support />
        </main>
        <Footer />
      </div>
    </LazyMotion>
  );
}

export default App;
