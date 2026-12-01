import { useReveal } from './hooks/useReveal';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Mission } from './components/Mission';
import { Impact } from './components/Impact';
import { Stories } from './components/Stories';
import { GetInvolved } from './components/GetInvolved';
import { Footer } from './components/Footer';

function App() {
  useReveal();

  return (
    <div className="min-h-screen bg-sand-50">
      <Header />
      <main>
        <Hero />
        <Mission />
        <Impact />
        <Stories />
        <GetInvolved />
      </main>
      <Footer />
    </div>
  );
}

export default App;
