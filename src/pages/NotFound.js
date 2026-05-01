
import { Link } from 'react-router-dom'

const NotFound = () => {
  return (
    <div className="notfound-container">
      <h1 className="notfoundH1">404 Not found page.</h1>
      <p className="notfoundP">Please go back to <Link to="/" className="link">Homepage</Link></p>
    </div>
  )
}

export default NotFound