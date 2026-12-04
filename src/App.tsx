import About from "./components/About";
import Education from "./components/Education";
import Experience from "./components/Experience";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Projects from "./components/Projects";
import Skills from "./components/Skills";

const App = () => {
  return (
    <div>
      <Header />
      <Hero />
      <Projects />
      <Experience />
      <Skills />
      <Education />
      <About />
    </div>
  );
};

export default App;
