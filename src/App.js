// import logo from "./logo.svg";
// import "./App.css";
// import Navbar from "./Components/Navbar.jsx";
// import Hero from "./Components/Hero.jsx";
// import Services from "./Components/Services.jsx";
// import Partners from "./Components/Partners.jsx";
// import About from "./Components/About.jsx";
// import Footer from "./Components/Footer.jsx";
// import "./index.css";
// import { useState, useEffect } from "react";
// // Main App Component
// const App = () => {
//   const [activeSection, setActiveSection] = useState("home");

//   useEffect(() => {
//     // Add styles to document
//     const styleElement = document.createElement("style");
//     styleElement.textContent = styles;
//     document.head.appendChild(styleElement);

//     // Scroll animation observer
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             entry.target.classList.add("visible");
//             setActiveSection(entry.target.id);
//           }
//         });
//       },
//       { threshold: 0.3 }
//     );

//     // Observe sections
//     const sections = document.querySelectorAll("section");
//     sections.forEach((section) => observer.observe(section));

//     return () => {
//       document.head.removeChild(styleElement);
//       observer.disconnect();
//     };
//   }, []);

//   return (
//     <div className="App">
//       <Navbar
//         activeSection={activeSection}
//         setActiveSection={setActiveSection}
//       />
//       <Hero />
//       <Services />
//       <Partners />
//       <About />
//       <Footer />
//     </div>
//   );
// };

// export default App;
import "./App.css";
import "./index.css";
import Navbar from "./Components/Navbar.jsx";
import Hero from "./Components/Hero.jsx";
import Services from "./Components/Services.jsx";
import Partners from "./Components/Partners.jsx";
import About from "./Components/About.jsx";
import Footer from "./Components/Footer.jsx";
import { useState, useEffect } from "react";

const App = () => {
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
            setActiveSection(entry.target.id);
          }
        });
      },
      { threshold: 0.3 }
    );

    const sections = document.querySelectorAll("section");
    sections.forEach((section) => observer.observe(section));

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <div className="App">
      <Navbar
        activeSection={activeSection}
        setActiveSection={setActiveSection}
      />
      <Hero />
      <Services />
      <Partners />
      <About />
      <Footer />
    </div>
  );
};

export default App;
