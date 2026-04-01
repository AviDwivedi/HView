import { Hero } from './components/Hero';
import { Products } from './components/Products';
import { Services } from './components/Services';
import { Footer } from './components/Footer';
import './App.css'; 

function App() {
  return (
    <div className="app-container">
      {/* Simple Header Navigation could go here, but omitted to focus on Hero 3D integration */}
      <main>
        <Hero />
        <Products />
        <Services />
      </main>
      <Footer />
    </div>
  );
}

export default App;
