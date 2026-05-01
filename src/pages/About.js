

const About = () => {
  return(
    <div className="about-main">
      <h1 className="aboutH1">About <span className="about-span">me</span></h1>
      <div className="about-parent">
        <div className="img-parent">
          <img className="about-img" src="Profile2.jpg" width="180px"/>
        </div>
        <div className="about-p-container"> 
          <p className="about-p">Hi! I'm <span className="about-span-p">Endrian Maglasang</span> a second-year Computer Science student at CAPSU pontevedra. I have always been passionate about technology and problem-solving, which led me to pursue a degree in Computer Science. Throughout my academic journey, I've gained experience in programming languages like Python, Java, and C++, and have been working on projects ranging from basic algorithms to building web applications.
          </p>
        </div>
      </div>
      <div className="recentProject-container">
        <h1 className="recentH1">Recent <span className="recentSpan">project</span></h1>
        <div className="projectPic-container">
          <img src="./ProjectPics/rps.jpg" width="140px"/>
          <img src="./ProjectPics/mqg.jpg" width="140px"/>
        </div>
      </div>
    </div>
  )
}

export default About