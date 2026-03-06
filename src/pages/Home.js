import React from "react";
import { Link } from "react-router-dom";
import "../components/Home.css";

function Home(){
return(
<div className="home-container">

<h1 className="home-title">Frontend Studio</h1>

<p className="home-subtitle">
Practice HTML, CSS and JavaScript in a live editor.
</p>

<Link to="/editor">
<button className="home-button">Start Coding</button>
</Link>
<div className="features">

<div className="feature-box">
<h3>HTML</h3>
<p>Write and test HTML code instantly.</p>
</div>

<div className="feature-box">
<h3>CSS</h3>
<p>Style your webpage live.</p>
</div>

<div className="feature-box">
<h3>JavaScript</h3>
<p>Add interactivity to your code.</p>
</div>

</div>

</div>
);
}

export default Home;