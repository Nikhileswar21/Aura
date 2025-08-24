import './Navbar.css'

const Navbar = () => {
  return (
    <div className='nav'>
        <div className="nav-logo">Aura</div>
        <ul className="nav-menu">
            <li   onClick={() => window.location.href = "https://www.citroen.in/"}
    style={{ cursor: "pointer" }}>Home</li>
            <li   onClick={() => window.location.href = "https://www.citroen.in/c3"}
    style={{ cursor: "pointer" }}>Explore</li>
            <li   onClick={() => window.location.href = "https://www.citroen.in/media-centre"}
    style={{ cursor: "pointer" }}>About</li>
            <li className='nav-contact'   onClick={() => window.location.href = "https://www.citroen.in/help"}
    style={{ cursor: "pointer" }}>Contact</li>
        </ul>
      
    </div>
  )
}

export default Navbar
