import { CartProvider } from './context/CartContext.jsx';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import Fuel from './components/Fuel.jsx';
import Menu from './components/Menu.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <CartProvider>
      <Header />
      <main>
        <Hero />
        <Fuel />
        <Menu />
      </main>
      <Footer />
    </CartProvider>
  );
}
