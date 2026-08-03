import { CartProvider } from "./context/CartContext";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import Collection from "./components/Collection";
import Story from "./components/Story";
import Marquee from "./components/Marquee";
import Features from "./components/Features";
import Newsletter from "./components/Newsletter";
import Footer from "./components/Footer";
import CartDrawer from "./components/CartDrawer";

export default function App() {
  return (
    <CartProvider>
      <Nav />
      <main>
        <Hero />
        <Collection />
        <Story />
        <Marquee />
        <Features />
        <Newsletter />
      </main>
      <Footer />
      <CartDrawer />
    </CartProvider>
  );
}
