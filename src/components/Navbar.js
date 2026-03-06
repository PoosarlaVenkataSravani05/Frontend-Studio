import React from "react";
import { Link } from "react-router-dom";

function Navbar(){

const navbarStyle={
display:"flex",
justifyContent:"space-between",
alignItems:"center",
padding:"15px 30px",
background:"#2c3e50"
};

const logoStyle={
color:"white",
margin:0
};

const navContainer={
display:"flex",
gap:"15px"
};

const buttonStyle={
textDecoration:"none",
background:"#4da6ff",
color:"white",
padding:"8px 16px",
borderRadius:"6px",
fontWeight:"500"
};

return(

<div style={navbarStyle}>

<h2 style={logoStyle}>Frontend Studio</h2>

<div style={navContainer}>

<Link to="/" style={buttonStyle}>Home</Link>

</div>

</div>

);

}

export default Navbar;