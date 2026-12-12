import Header from "../1.Header/Header";
import Footer from "../7.Footer/Footer";
import Contact from "../6.Contact/Contact";
import "./Project.css";
import projectImage from "../../assets/Business Woman111.jpg";

const Project3 = () => {
  return (
    <>
      <Header />
      <div className="project-page">
        <h1>Professional Machine Maintenance</h1>
        <img
          src={projectImage}
          alt="Professional Machine Maintenance"
          className="project-page-image"
        />
        <p>
          ETERNAL KNOWLEDGE Construction provides professional machine maintenance services,
          supporting stable equipment operation with reliable technology. Our
          projects are driven by meticulous planning, designing, and execution.
        </p>
        <p>Case Study: Industrial equipment maintenance in All Region.</p>
        <div className="navigation-buttons">
          <a href="/" className="back-link">
            Back to Main Page
          </a>
          <a href="/project1" className="next-link">
            Next Project
          </a>
        </div>
      </div>
      <Contact />
      <Footer />
    </>
  );
};

export default Project3;