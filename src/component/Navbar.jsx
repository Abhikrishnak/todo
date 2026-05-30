import {Link, link} from "react-router-dom";
export const Navbar=()=>{
    return (
      <nav classroom="navbar">
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
      </nav>

    );
}