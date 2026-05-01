import { Link , Outlet } from 'react-router-dom'

const ContactLayout = () => {
  return(
    <div className="footer-main">
      <div className="footer-parent">
        <div className="h1-container">
          <h1 className="footerH1">Let's Talk</h1>
        </div>
        <div className="footer-p-container">
          <p className="footer-p">Every project starts with a chat. Endrian leads our clients conversation and will be happy to discuss your project. He will also pull in the right people from the team when needed.
          </p>
          <Link to="contactForm" id="footerBtn">Tell us about your project</Link>
        </div>
        <div className="account-container">
          <p className="email-p">Email:
            <span className="email-span"> maglasangendrian@gmail.com</span>
          </p>
          <p className="no-p">63+
          <span className="no-span"> 9469843388</span>
          </p>
          <p className="address-p">Address: 
            <span className="address-span"> Roxas city, capiz, 5800</span>
          </p>
        </div>
        <div className="footer-pic-container">
          <div className="footer-pic">
            <img className="footer-allpic" src="./Footerpic/Youtube.jpeg" width="25px"/>
            <img className="footer-allpic" src="./Footerpic/Facebook.jpeg" width="25px"/>
            <img className="footer-allpic" src="./Footerpic/TikTok.jpeg" width="25px"/>
            <img className="footer-allpic" src="./Footerpic/Instagram.jpeg"
            width="25px"/>              
          </div>
          <div classNamw="portfolio-p-container">
            <p className="portfolio-p">New portfolio <br/> <span className="portfolio-span">April 12, 2026</span>
            </p>
          </div>
          <div className="created-p-container">
            <p className="created-p">Created by: <span className="created-span"> E. Maglasang</span>
            </p>
          </div>
        </div>
        <Outlet/>
      </div>
    </div>
  )
  
}

export default ContactLayout