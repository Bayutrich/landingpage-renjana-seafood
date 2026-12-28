import MainLayout from "./component/MainLayout";
import Hero from "./component/Hero";
import About from "./component/About";
import Product from "./component/Product";
import Location from "./component/Location";
import Contact from "./component/Contact";

function App() {
  return (
    <>
      <MainLayout>
        <Hero />
        <About />
        <Product />
        <Location />
        <Contact />
      </MainLayout>
    </>
  );
}

export default App;
