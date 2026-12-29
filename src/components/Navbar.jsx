
function Navbar({cartCount}){
    return(
        <div className="navbar">
            <h2 className="logo">SHOP EASE</h2>
            <h2 className="logo">MY PRODUCTS</h2>
            <div className="nav-links">
                
                <h2 >🛒 Cart [ {cartCount} ]</h2>
            </div>

        </div>
    )
}

export default Navbar;