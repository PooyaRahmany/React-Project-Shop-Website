import styled from "./Navabr.module.css"
import { Link } from "react-router-dom";
function Navbar () {
    return (
        <div className={styled.NavbarWrapper}>
            <Link to="/">
            <h2>پویا بلاگ</h2>
            </Link>
            <Link to="/about">
            <h3>درباره</h3>
            </Link>
            <Link to="/Shop">
            <h3>شاپ</h3>
            </Link>
            <Link to="/Create-Articels">
            <h3>ساخت مقاله</h3>
            </Link>
            
        </div>
    )
}
export  default Navbar ;