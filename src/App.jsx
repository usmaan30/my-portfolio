import NavBar from "./Components/NavBar";
import Home from "./Components/Home";
import Portfolio from "./Components/portfolio";
import About from "./Components/About";
import Experience from "./Components/Experience";
import Contact from "./Components/Contact";
import Footer from "./Components/Footer";

function App() {
  return (
    <>
      <NavBar />
      <main>
        <Home />
        <Portfolio />
        <About />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
