import React from 'react'
import './Gaming.css'
import logo3 from "../../assets/glogo1.jpg"
import logo4 from "../../assets/glogo2.jpg"
import Nav from "../../Components/Navbar/Nav.jsx"

const Gaming = () => {
  return (
    <div className='.home-layout'>
      <Nav />
      <div className="content-area">
    <label><iframe
      src='https://www.youtube.com/embed/ga7vHbE4YiI'
      className="video"
      allowFullScreen/><br></br>
      <div className='title'><img src={logo3} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
      <h3>😜யாரு சாமி இவன்??🤔|Free Fire Attacking Squad Ranked GamePlay Tamil|Ranked | Tips&TRicks Tamil</h3></div>
      <b style={{margin:"40px"}}>Gaming Tamilan</b><br></br><span style={{margin:"40px"}}>300M subscribers</span></label>

    <label><iframe
    src='https://www.youtube.com/embed/JJTRUrc531o'
    className='video'
    allowFullScreen/><br></br>
    <div className='title'><img src={logo4} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
    <h3>💥 Facecam Video 1vs1 Warloop vs Hariscar 💥 // Most Awaited Match // FreeFire</h3></div>
    <b style={{margin:"40px"}}>Harish Scar</b><br></br><span style={{margin:"40px"}}>287M subscribers</span></label>
    
    <label><iframe
      src='https://www.youtube.com/embed/8Sc27BGlWAk'
      className="video"
      allowFullScreen/><br></br>
      <div className='title'><img src={logo3} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
      <h3>Tharamana Sambavam🔥|Free Fire Attacking Squad Ranked GamePlay Tamil | Ranked |Tips&TRicks Tamil</h3></div>
      <b style={{margin:"40px"}}>Gaming Tamilan</b><br></br><span style={{margin:"40px"}}>300M subscribers</span></label>

      <label><iframe
    src='https://www.youtube.com/embed/ca2NB1syuxI'
    className='video'
    allowFullScreen/><br></br>
    <div className='title'><img src={logo4} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
    <h3>💥 Gaming Tamizhan 1 vs 1 Hari scar 💥 Onetap Challenge All Gun // FreeFire ❤ Advance Happy Pongal ❤</h3></div>
    <b style={{margin:"40px"}}>Harish Scar</b><br></br><span style={{margin:"40px"}}>287M subscribers</span></label>

    <label><iframe
      src='https://www.youtube.com/embed/OQ4excS3cCY'
      className="video"
      allowFullScreen/><br></br>
      <div className='title'><img src={logo3} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
      <h3>😜யாரு சாமி இவன்??🤔|Free Fire Attacking Squad Ranked GamePlay Tamil|Ranked | Tips&TRicks Tamil</h3></div>
      <b style={{margin:"40px"}}>Gaming Tamilan</b><br></br><span style={{margin:"40px"}}>300M subscribers</span></label>

      <label><iframe
    src='https://www.youtube.com/embed/UyaZVT5GXVI'
    className='video'
    allowFullScreen/><br></br>
    <div className='title'><img src={logo4} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
    <h3>💥 New Tips And Tricks 3 Step Only Handcam Onetap💥 // FreeFire</h3></div>
    <b style={{margin:"40px"}}>Harish Scar</b><br></br><span style={{margin:"40px"}}>287M subscribers</span></label>
  </div>
    </div>
  )
}

export default Gaming