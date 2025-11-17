import React from 'react'
import './Tech.css'
import logo10 from "../../assets/isane.jpg"
import logo11 from "../../assets/Madan.jpg"
import Nav from '../../Components/Navbar/Nav.jsx'

const Tech = () => {
  return (
    <div className='.home-layout'>
      <Nav />
      <div className="content-area">
          <label><iframe
            src='https://www.youtube.com/embed/EiOSRml50FE'
            className="video"
            allowFullScreen/><br></br>
            <div className='title'><img src={logo10} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
            <h3>The Most Advanced Space Probes For Interstellar Travel</h3></div>
            <b style={{margin:"40px"}}>Insane Curiosity</b><br></br><span style={{margin:"40px"}}>613K subscribers</span></label>
      
          <label><iframe
          src='https://www.youtube.com/embed/Zu-GEGWKLZQ'
          className='video'
          allowFullScreen/><br></br>
          <div className='title'><img src={logo11} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
          <h3>We Are Not SAFE?! 😨 | Madan Gowri | MG Squad 🖖🏻</h3></div>
          <b style={{margin:"40px"}}>Madan Gowri</b><br></br><span style={{margin:"40px"}}>8.45M subscribers</span></label>
          
          <label><iframe
            src='https://www.youtube.com/embed/w5XJIrNxwXs'
            className="video"
            allowFullScreen/><br></br>
            <div className='title'><img src={logo10} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
            <h3>How Long Would It Take Us To Reach The Andromeda Galaxy?</h3></div>
            <b style={{margin:"40px"}}>Insane Curiosity</b><br></br><span style={{margin:"40px"}}>613k subscribers</span></label>
      
            <label><iframe
          src='https://www.youtube.com/embed/sQPYGs9uC7s'
          className='video'
          allowFullScreen/><br></br>
          <div className='title'><img src={logo11} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
          <h3>மனிதனை மிஞ்சும் AI | Madan Gowri Clips</h3></div>
          <b style={{margin:"40px"}}>Madan Gowri</b><br></br><span style={{margin:"40px"}}>8.45M subscribers</span></label>
      
          <label><iframe
            src='https://www.youtube.com/embed/Oa9aWdcCC4o'
            className="video"
            allowFullScreen/><br></br>
            <div className='title'><img src={logo10} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
            <h3>The World in 2050: Future Technology</h3></div>
            <b style={{margin:"40px"}}>Insane Curiosity</b><br></br><span style={{margin:"40px"}}>613k subscribers</span></label>
      
            <label><iframe
          src='https://www.youtube.com/embed/Pn1u5fGQy-M'
          className='video'
          allowFullScreen/><br></br>
          <div className='title'><img src={logo11} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
          <h3>World’s First AI Baby Born 🤯 Explained! | Madan Gowri | Tamil | MG Squad 🖖🏻</h3></div>
          <b style={{margin:"40px"}}>Madan Gowri</b><br></br><span style={{margin:"40px"}}>8.45M subscribers</span></label>
        </div>
    </div>
  )
}

export default Tech