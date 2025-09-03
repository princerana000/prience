import React, { useState } from 'react'
import './Navbar.css'


const Navbar = ({setShowLogin}) => {

    const [menu,setMenu] = useState("home");

  return (
    <div className='navbar'>
       <ul className="navbar-menu">
          <li className={menu === "home" ? "active" : ""} onClick={() => setMenu("home")}>home</li>
          <li className={menu === "menu" ? "active" : ""} onClick={() => setMenu("menu")}>menu</li>
          <li className={menu === "mobile" ? "active" : ""} onClick={() => setMenu("mobile")}>mobile</li>
          <li className={menu === "contact" ? "active" : ""} onClick={() => setMenu("contact")}>contact us</li>
       </ul>
       <div className="navbar-right">
            <button onClick={() => setShowLogin(true)}>Sign in</button>
       </div>
    </div>
  )
}

export default Navbar