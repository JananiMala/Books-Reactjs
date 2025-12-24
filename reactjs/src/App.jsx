import React from "react";
import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import Bookspace from "./components/Bookspace/Bookspace";
import Value from "./components/Value/Value";
import Contact from "./components/Contact/Contact";
import GetStarted from "./components/GetStarted/GetStarted";
import Footer from "./components/footer/footer";

const App = () => {
  return (
    <div className="App">
      <Header />
      <Hero />
      <Bookspace /> 
      <Value />
      <Contact />
      <GetStarted />
      <Footer />
    </div>
  );
};

export default App;
