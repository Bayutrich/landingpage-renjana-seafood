import MainLayout from "./component/MainLayout";
import Home from "./component/Home";
import About from "./component/About";
import Product from "./component/Product";
import Location from "./component/Location";
import Contact from "./component/Contact";
import LoadingScreen from "./component/LoadingScreen";

function App() {
  return (
    <>
      <LoadingScreen />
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
