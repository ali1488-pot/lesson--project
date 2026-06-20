import {Link} from "react-router-dom"

function Navbar(){
    return(
        <>
        <nav className="nav">
            <h3>Supermarker</h3>

            <div>
                <Link to="/">Гдавная</Link>
                <Link to="/">Магазин</Link>
            </div>
        </nav>
        </>
    )
}
export default Navbar