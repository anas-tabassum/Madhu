import "../assets/Navbar.css"
import { Link } from "react-router-dom"

const Navbar = () => {
    return(
        <div className="nav">
            <Link to="/">Home</Link>
            <Link to="/products">Products</Link>
            <Link to="contact">Contact</Link>
            <Link to="/about">About</Link>
        </div>
    )
}

export default Navbar