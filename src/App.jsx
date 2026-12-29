import MainLayout from "./component/MainLayout";
import Home from "./component/Home";
import About from "./component/About";
import Product from "./component/Product";
import Location from "./component/Location";
import Contact from "./component/Contact";

function App() {
  return (
    <>
      <MainLayout>
        <Home />
        <About />
        <Product />
        <Location />
        <Contact />
      </MainLayout>
    </>
  );
}

export default App;
