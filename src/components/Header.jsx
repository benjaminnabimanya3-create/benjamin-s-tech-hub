import { Link } from "react-router-dom";

function Header (){
    return(
        <header className="header">
            <h2>Benjamin's Tech Hub</h2>

            <nav>
                <Link to="/">Login</Link>
                <Link to="/signup">Signup</Link>
                <Link to="/products">Products</Link>
            </nav>
        </header>
    );
}


export default Header;