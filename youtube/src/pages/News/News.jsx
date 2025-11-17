import React from 'react'
import './News.css'
import logo6 from "../../assets/WION.jpg"
import logo7 from "../../assets/TOI.jpg"
import Nav from '../../Components/Navbar/Nav.jsx'
const News = () => {
  return (
    <div className='.home-layout'>
      <Nav />
      <div className="content-area">
          <label><iframe
            src='https://www.youtube.com/embed/AP4_9C-_oac?list=RDNSAP4_9C-_oac'
            className="video"
            allowFullScreen/><br></br>
            <div className='title'><img src={logo6} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
            <h3>Russia-Ukraine War: Thermal Power Plant In Kyiv, Kharkiv, Donetsk Oblast Damaged | WION</h3></div>
            <b style={{margin:"40px"}}>WION</b><br></br><span style={{margin:"40px"}}>10.2M subscribers</span></label>
      
          <label><iframe
          src='https://www.youtube.com/embed/Ck2HRx-2CmA'
          className='video'
          allowFullScreen/><br></br>
          <div className='title'><img src={logo7} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
          <h3>‘Kyiv’s Military Power Centre Bombed’: Russian Blitz ‘Kills 8,200+ Ukrainian Soldiers In Just…</h3></div>
          <b style={{margin:"40px"}}>Times Of India</b><br></br><span style={{margin:"40px"}}>5.66M subscribers</span></label>
          
          <label><iframe
            src='https://www.youtube.com/embed/IAECT14kH5o?list=RDNSIAECT14kH5o'
            className="video"
            allowFullScreen/><br></br>
            <div className='title'><img src={logo6} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
            <h3>Russia-Ukraine War: Putin Unleashes 150,000 Troops on Pokrovsk | WORLD DNA</h3></div>
            <b style={{margin:"40px"}}>WION</b><br></br><span style={{margin:"40px"}}>10.2M subscribers</span></label>
      
            <label><iframe
          src='https://www.youtube.com/embed/Ygf0Z0thwk0'
          className='video'
          allowFullScreen/><br></br>
          <div className='title'><img src={logo7} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
          <h3>'History Won't Judge...': Top Foreign Affairs Expert Slams Trump Over Tariffs, Shares Advice To Modi</h3></div>
          <b style={{margin:"40px"}}>Times Of India</b><br></br><span style={{margin:"40px"}}>5.66M subscribers</span></label>
      
          <label><iframe
            src='https://www.youtube.com/embed/omBBtIM1zsE'
            className="video"
            allowFullScreen/><br></br>
            <div className='title'><img src={logo6} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
            <h3>Israel-Hamas War: Biden Will Keep Pressing Diplomatic Efforts In Gaza, Lebanon | WION World DNA</h3></div>
            <b style={{margin:"40px"}}>WION</b><br></br><span style={{margin:"40px"}}>10.2M subscribers</span></label>
      
            <label><iframe
          src='https://www.youtube.com/embed/N3xDYtHmQnk'
          className='video'
          allowFullScreen/><br></br>
          <div className='title'><img src={logo7} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
          <h3>'Trump Tariffs May Backfire': Ex-US Trade Official Issues Stark Warning For U.S Inflation, Economy</h3></div>
          <b style={{margin:"40px"}}>Times Of India</b><br></br><span style={{margin:"40px"}}>5.66M subscribers</span></label>
        </div>
    </div>
  )
}

export default News