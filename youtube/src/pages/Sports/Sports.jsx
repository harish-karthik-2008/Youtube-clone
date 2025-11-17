import React from 'react'
import './Sports.css'
import logo8 from "../../assets/ICC.jpg"
import logo9 from "../../assets/Asian.webp"
import Nav from '../../Components/Navbar/Nav.jsx'

const Sports = () => {
  return (
    <div className='.home-layout'>
      <Nav />
      <div className="content-area">
          <label><iframe
            src='https://www.youtube.com/embed/VQpTVVsNHQs'
            className="video"
            allowFullScreen/><br></br>
            <div className='title'><img src={logo8} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
            <h3>Glenn Maxwell produces one of the greatest ODI knocks of all-time | CWC23</h3></div>
            <b style={{margin:"40px"}}>ICC</b><br></br><span style={{margin:"40px"}}>12M subscribers</span></label>
      
          <label><iframe
          src='https://www.youtube.com/embed/WQdqgrWvy6g'
          className='video'
          allowFullScreen/><br></br>
          <div className='title'><img src={logo9} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
          <h3>Super11 Asia Cup 2023 | Super 4 | Pakistan vs India | Full Match Highlights</h3></div>
          <b style={{margin:"40px"}}>Asian Cricket Council</b><br></br><span style={{margin:"40px"}}>5M subscribers</span></label>
          
          <label><iframe
            src='https://www.youtube.com/embed/0j2CV-__V48'
            className="video"
            allowFullScreen/><br></br>
            <div className='title'><img src={logo8} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
            <h3>Every unplayable delivery from Cricket World Cup 2023 💫</h3></div>
            <b style={{margin:"40px"}}>ICC</b><br></br><span style={{margin:"40px"}}>12M subscribers</span></label>
      
            <label><iframe
          src='https://www.youtube.com/embed/F0_aypvtW8Y'
          className='video'
          allowFullScreen/><br></br>
          <div className='title'><img src={logo9} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
          <h3>The Best Yorkers of the 2019 CWC! | Unplayable Deliveries | ICC Cricket World Cup 2019</h3></div>
          <b style={{margin:"40px"}}>ICC</b><br></br><span style={{margin:"40px"}}>12M subscribers</span></label>
      
          <label><iframe
            src='https://www.youtube.com/embed/q4ymqBnJUQI'
            className="video"
            allowFullScreen/><br></br>
            <div className='title'><img src={logo8} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
            <h3>Vaibha Suryavanshi's 50 Moment | India 'A' vs UAE | DP World Asia Cup Rising Stars 2025</h3></div>
            <b style={{margin:"40px"}}>Asian Cricket Council</b><br></br><span style={{margin:"40px"}}>5M subscribers</span></label>
      
            <label><iframe
          src='https://www.youtube.com/embed/vdNrPdeEuYQ'
          className='video'
          allowFullScreen/><br></br>
          <div className='title'><img src={logo9} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
          <h3>Super11 Asia Cup 2023 | Final | India vs Sri Lanka | Highlights</h3></div>
          <b style={{margin:"40px"}}>Asian Cricket Council</b><br></br><span style={{margin:"40px"}}>5M subscribers</span></label>
        </div>
    </div>
  )
}

export default Sports