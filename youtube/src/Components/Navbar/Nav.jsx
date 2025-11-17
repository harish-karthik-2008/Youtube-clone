
import React from 'react'
import {useNavigate} from "react-router-dom";
import logo from"../../assets/YouTube-Logo.png";
import csk from"../../assets/csk.jpg";
import ronaldo from"../../assets/ronaldo.jpg";
import mrbeast from"../../assets/mrbeast.png";
import { FaHome } from "react-icons/fa";
import { MdSportsCricket } from "react-icons/md";
import { SiYoutubegaming } from "react-icons/si";
import { LuTv } from "react-icons/lu";
import { IoMusicalNotesSharp } from "react-icons/io5";
import { GiNewspaper } from "react-icons/gi";
import { GrTechnology } from "react-icons/gr";
import { CiSearch } from "react-icons/ci";
import './Nav.css'

const Nav = () => {
  const navigate = useNavigate();
  return (
    <div>
        <div className='hor-nav'>
        <div className="logo-box">
        <img src={logo} style={{width:"150px",borderRadius:"30%"}} />

        </div>
        <input type="text" placeholder="Search" className='search'/>
        <CiSearch style={{width:"30px",height:"30px", marginLeft:"-40px"}} />
        <button className='login' onClick={()=>navigate("/Login")}>Login</button>
        </div>
        <div className="sidebar">
  <div className="menu-section">
    <label className="nav-item" onClick={() => navigate("/")}>
      <FaHome className="icon" />
      <span className='category'>Home</span>
    </label>

    <label className="nav-item" onClick={() => navigate("/sports")}>
      <MdSportsCricket className="icon" />
      <span className='category'>Sports</span>
    </label>

    <label className="nav-item" onClick={() => navigate("/gaming")}>
      <SiYoutubegaming className="icon" />
      <span className='category'>Gaming</span>
    </label>

    <label className="nav-item" onClick={() => navigate("/Entertainment")}>
      <LuTv className="icon" />
      <span className='category'>Entertainment</span>
    </label>

    <label className="nav-item" onClick={() => navigate("/Music")}>
      <IoMusicalNotesSharp className="icon" />
      <span className='category'>Music</span>
    </label>

    <label className="nav-item" onClick={() => navigate("/News")}>
      <GiNewspaper className="icon" />
      <span className='category'>News</span>
    </label>

    <label className="nav-item" onClick={() => navigate("/Technology")}>
      <GrTechnology className="icon" />
      <span className='category'>Technology</span>
    </label>
  </div>

  <hr />

  <div className="menu-section">
    <h3 className="section-title">Subscriptions</h3>

    <label className="sub">
      <img src={mrbeast} className="sub-img" />
      <span>MrBeast</span>
    </label>

    <label className="sub">
      <img src={csk} className="sub-img" />
      <span>CSK</span>
    </label>

    <label className="sub">
      <img src={ronaldo} className="sub-img" />
      <span>Ronaldo</span>
    </label>
  </div>
</div>

    </div>
  )
}

export default Nav