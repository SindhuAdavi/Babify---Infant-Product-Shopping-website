import React, { useContext,useRef,useState } from "react"
import '../navbar/navbar.css'
import logo from '../assets/img/logo.jpg'
import cart_icon from '../assets/img/cart image.png'
import { Link } from "react-router-dom"
import { ShopContext } from "../../Context/ShopContext"
import menu_icon from '../assets/img/dropdown-icon.png'

const Navbar=()=>{

    const [menu,setMenu]=useState("Shop");
    const {getTotalCartItems} = useContext(ShopContext);
    const menuRef = useRef();
    const dropdown_toggle =(e) =>{
        menuRef.current.classList.toggle('nav-menu-visible');
        e.target.classList.toggle('open');
    }

    return(
        <div className="navbar">
            <div className="nav-logo">
                <img src={logo} alt="" />
                <p>BABIFY</p>
            </div>
            <img className="nav-dropdown" onClick={dropdown_toggle} src={menu_icon} alt="" />
            <ul ref={menuRef} className="nav-menu">
                {/* "{menu==="clothes"?<hr/>:<></>" this statement is to apply the css of hr only when we click on
                either the clothes menu or care menu or the fun menu */}
                <li onClick={()=>{setMenu("Shop")}}><Link style={{textDecoration:'none'}} to='/'>Shop</Link>{menu==="Shop"?<hr/>:<></>}</li>
                <li onClick={()=>{setMenu("clothes")}}><Link style={{textDecoration:'none'}} to='/clothes'>Clothes</Link>{menu==="clothes"?<hr/>:<></>}</li>
                <li onClick={()=>{setMenu("care")}}><Link style={{textDecoration:'none'}} to='/baby care'>Care</Link>{menu==="care"?<hr/>:<></>}</li>
                <li onClick={()=>{setMenu("fun")}}><Link style={{textDecoration:'none'}} to='/fun'>Fun</Link>{menu==="fun"?<hr/>:<></>}</li>
                <li onClick={()=>{setMenu("others")}}><Link style={{textDecoration:'none'}} to='/others'>Others</Link>{menu==="others"?<hr/>:<></>}</li>

            </ul>
            <div className="nav-login-cart">
                {localStorage.getItem('auth-token')?<button onClick={()=>{localStorage.removeItem('auth-token');window.location.replace('/')}}>Logout</button>
                :<Link to='/login'><button>Login</button></Link>}
                
                {/* login button */}
                <Link to='/cart'><img src={cart_icon} alt="" /></Link>
                <div className="nav-cart-count">{getTotalCartItems()}</div> 
                {/* above statement is for cart count */}
            </div>


        
        </div>
    )
}
export default Navbar;










