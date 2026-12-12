import Header from "../1.Header/Header";
import Footer from "../7.Footer/Footer";
import Contact from "../6.Contact/Contact";
import "./Project.css";
import projectImage from "../../assets/Business woman1.JPG";

const Project1 = () => {
  return (
    <>
      <Header />
      <div className="project-page">
        <h1>Precision Blacksmithing Techniques</h1>
        <img
          src={projectImage}
          alt="Precision Blacksmithing"
          className="project-page-image"
        />
        <p>
          ETERNAL KNOWLEDGE Construction specializes in precision blacksmithing techniques,
          ensuring reliable technology for grinding, cutting, and assembly. Our
          focus is on planning, designing, and executing projects with
          exceptional quality.
        </p>
        <p>
          Case Study: Metal processing and steel frame construction in Chiba
          Prefecture.
        </p>
        <div className="navigation-buttons">
          <a href="/" className="back-link">
            Back to Main Page
          </a>
          <a href="/project2" className="next-link">
            Next Project
          </a>
        </div>
      </div>
      <Contact />
      <Footer />
    </>
  );
};

export default Project1;