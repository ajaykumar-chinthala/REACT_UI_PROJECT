
function Navbar({cartCount}){
    return(
        <div className="navbar">
            <h2 className="logo">SHOP HERE</h2>
            <h2 className="logo">MY PRODUCTS</h2>
            <div className="nav-links">
                
                <h2 key={cartCount} className="cart-link">
                    <span className="cart-icon" aria-hidden="true">🛒</span> Cart [ <span className="cart-count" aria-live="polite">{cartCount}</span> ]
                </h2>
            </div>

        </div>
    )
}

export default Navbar;