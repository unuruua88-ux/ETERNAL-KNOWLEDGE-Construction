import Header from "../1.Header/Header";
import Footer from "../7.Footer/Footer";
import Contact from "../6.Contact/Contact";
import "./Project.css";
import projectImage from "../../assets/business woman1111.jpg";

const Project2 = () => {
  return (
    <>
      <Header />
      <div className="project-page">
        <h1>Professional Welding Technology</h1>
        <img
          src={projectImage}
          alt="Professional Welding"
          className="project-page-image"
        />
        <p>
          ETERNAL KNOWLEDGE Construction excels in professional welding technology, ensuring
          strength and safety in architectural steel frames. Our approach
          integrates planning, designing, and execution to deliver superior
          results.
        </p>
        <p>Case Study: Welding work for architectural steel frames in Tokyo.</p>
        <div className="navigation-buttons">
          <a href="/" className="back-link">
            Back to Main Page
          </a>
          <a href="/project3" className="next-link">
            Next Project
          </a>
        </div>
      </div>
      <Contact />
      <Footer />
    </>
  );
};

export default Project2;