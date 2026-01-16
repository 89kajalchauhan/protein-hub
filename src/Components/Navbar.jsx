import React from 'react'
import { NavLink } from "react-router-dom";
import styles from "./Navbar.module.css"

const Navbar = () => {
  return (
    
   <nav className={styles.nav}>
    <h2 className= {styles.logo}>PROTEIN ADDA</h2>
    <ul className= {styles.link}>
    <NavLink to="/">Home</NavLink>
        <NavLink to="/Products">Products</NavLink>
            <NavLink to="/about">About</NavLink>
              <NavLink to="/Contact">Contact</NavLink>
              <NavLink to="/cart" className={styles.carBtn}>
                Cart
              </NavLink>

    </ul>
   </nav>

)
}

export default Navbar