import Banner from "./components/Banner/Banner";
import BannerWinter from "./components/Banner/BannerWinter";
import Blog from "./components/Blog/Blog";
import Brand from "./components/Brand/Brand";
import Category from "./components/Category/Category";
import Footer from "./components/Footer/Footer";
import Hero from "./components/Hero/Hero";
import Navbar from "./components/Navbar/Navbar";
import Products from "./components/Product/Products";
import Services from "./components/Services/Services";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Category />
      <Services />
      <Banner />
      <Products />
      <BannerWinter />
      <Blog />
      <Brand />
      <Footer />
    </>
  );
}

export default App;
