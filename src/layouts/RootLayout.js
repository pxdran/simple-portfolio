
import { NavLink , Outlet } from 'react-router-dom'
const RootLayout = () => {
  return ( 
    <div className="header-parent">
      <div className="header-container">
        <h1 className="headerH1">sye.<span className="h1Span">dev</span>
        </h1>
          <nav>
            <NavLink to="/" /*className="home"*/>Home</NavLink>
            <NavLink to="about" >About</NavLink>
            <NavLink to="skills" >Skills</NavLink>
            <NavLink to="contact" >Contact</NavLink>
          </nav>
      </div>
      <Outlet/>
    </div>
  )
}

export default RootLayout