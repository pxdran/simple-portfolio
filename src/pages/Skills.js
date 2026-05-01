

const Skills = () => {
  return(
    <div className="skills-main">
      <h1 className="skillsH1">Skills</h1>
      <div className="skills-parent">
        <div className="skills-html">
          <img className="skills-pic" src="./Skillspic/Html.png" width="70px"/>
        </div>
        <div className="skills-p-html">
          <p className="skills-p">HTML, or Hypertext Markup Language, is the standard language used to create and structure web pages.
          </p>
        </div>
        <div className="skills-css">
          <img className="skills-pic" src="./Skillspic/Css.png" width="70px"/>
        </div>
        <div className="skills-p-css">
          <p className="skills-p">CSS, which stands for Cascading Style Sheets, is a stylesheet language used in web development to control the presentation and formatting of HTML documents.
          </p>            
        </div>
        <div className="skills-js">
          <img className="skills-pic" src="./Skillspic/Js.png" width="70px"/>
        </div>
        <div className="skills-p-js">
          <p className="skills-p">JavaScript is a dynamic, interpreted programming language primarily used for developing interactive and dynamic content on websites.
          </p>
        </div>
        <div className="skills-react">
          <img className="skills-pic" src="./Skillspic/React.jpeg" width="70px" height="70px"/>
        </div>
        <div className="skills-p-react">
          <p className="skills-p">React is a popular open-source JavaScript library maintained by Meta and a community,
          </p>
        </div>
      </div>
    </div>
  );
};

export default Skills