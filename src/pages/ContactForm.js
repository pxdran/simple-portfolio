
import { useState } from 'react'
const ContactForm = () => {
  
  const [click, clicked] = useState([""]);
  const [firstname, setFirstname] = useState([""]);
  const [lastname, setLastname] = useState([""]);
  const [email, setEmail] = useState([""]);
  
  
  const submitBtn = () => {
    if(click){
      clicked(alert("You sent a message!"))
    }
  }
  
  return(
    <div className="root-contactForm">
      <div className="contact-container">
        <h1 className="contactH1">Contact  <span className="usSpan"> us</span></h1>
      </div>
      <div className="text-contact">
        <h1 className="textH1">For commissions and project inquires, Please email: 
        </h1>
        <a href="" className="emailLink">maglasangendrian@gmail.com</a><br/>
        <p className="textP">or send a message via this form</p>
      </div>
      <form>
        <div className="form-container">
          <div className="content-container">
            <label for="firstname">First name</label>
            <input type="text" className="firstname" id="firstnameInput"/>

            <label for="lastname">Last name</label>
            <input type="text" className="lastname" id="lastnameInput" required/>
            <label for="email">Email Address</label>
            <input type="email" className="email" id="emailInput" required/>
            <label for="tel">Telephone no.</label>
            <input type="tel" className="tel"/>
            <label for="write">Write a message</label>
            <input type="text" className="textarea"/>
            <br/>
            <button onClick={submitBtn} className="btn">Submit</button>
          </div>
        </div>
      </form>
      <div className="footer">
        <div className="footer-contact">
          <div className="new-portfolio">
            <p className="newP">New portfolio:<br/> <span className="newSpan">April 28, 2026</span></p>
          </div>
          <div className="e-maglasang">
            <p className="created">Created by: <span className="maglasang">E. Maglasang</span></p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ContactForm