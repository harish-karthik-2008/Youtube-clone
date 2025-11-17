import React from 'react'
import './Music.css'
import logo5 from "../../assets/Thinkmusic.jpg"
import logo2 from "../../assets/SunTv.jpg"
import Nav from '../../Components/Navbar/Nav.jsx'

 const Music = () => {
  return (
    <div className='.home-layout'>
      <Nav />
      <div className="content-area">
          <label><iframe
            src='https://www.youtube.com/embed/4Bsc2uI_LsM?list=RD4Bsc2uI_LsM'
            className="video"
            allowFullScreen/><br></br>
            <div className='title'><img src={logo5} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
            <h3>Oorum Blood | Dude | Pradeep Ranganathan, Mamitha | Sai Abhyankkar| Keerthiswaran|Paal Dabba| Mythri</h3></div>
            <b style={{margin:"40px"}}>Think Music India</b><br></br><span style={{margin:"40px"}}>21.8M subscribers</span></label>
      
          <label><iframe
          src='https://www.youtube.com/embed/7CajfS_iVQM?list=RD7CajfS_iVQM'
          className='video'
          allowFullScreen/><br></br>
          <div className='title'><img src={logo2} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
          <h3>Thaai Kelavi - Official Video Song | Thiruchitrambalam | Dhanush | Anirudh | Sun Pictures</h3></div>
          <b style={{margin:"40px"}}>Sun TV</b><br></br><span style={{margin:"40px"}}>31.7M subscribers</span></label>
          
          <label><iframe
            src='https://www.youtube.com/embed/sWT7S6T0Qzw?list=RDsWT7S6T0Qzw'
            className="video"
            allowFullScreen/><br></br>
            <div className='title'><img src={logo5} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
            <h3>Pottala Muttaye | Thalaivan Thalaivii | Vijay Sethupathi,Nithya Menen |Pandiraaj |Santhosh Narayanan</h3></div>
            <b style={{margin:"40px"}}>Think Music India</b><br></br><span style={{margin:"40px"}}>21.8M subscribers</span></label>
      
            <label><iframe
          src='https://www.youtube.com/embed/cEWwJxEq9Lg?list=RDcEWwJxEq9Lg'
          className='video'
          allowFullScreen/><br></br>
          <div className='title'><img src={logo2} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
          <h3>Megham Karukatha - Official Video Song | Thiruchitrambalam | Dhanush | Anirudh | Sun Pictures</h3></div>
          <b style={{margin:"40px"}}>Sun TV</b><br></br><span style={{margin:"40px"}}>31.7M subscribers</span></label>
      
          <label><iframe
            src='https://www.youtube.com/embed/BAOdoV7jQVo?list=RDBAOdoV7jQVo'
            className="video"
            allowFullScreen/><br></br>
            <div className='title'><img src={logo5} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
            <h3>Rise Of Dragon - Video Song | Dragon | Pradeep Ranganathan | Ashwath Marimuthu | Leon James | AGS</h3></div>
            <b style={{margin:"40px"}}>Think Music India</b><br></br><span style={{margin:"40px"}}>21.8M subscribers</span></label>
      
            <label><iframe
          src='https://www.youtube.com/embed/RgOEKdA2mlw?list=RDRgOEKdA2mlw'
          className='video'
          allowFullScreen/><br></br>
          <div className='title'><img src={logo2} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
          <h3>Water Packet - Video Song | RAAYAN | Dhanush | Sun Pictures | A.R. Rahman | Santhosh Narayanan</h3></div>
          <b style={{margin:"40px"}}>Sun TV</b><br></br><span style={{margin:"40px"}}>31.7M subscribers</span></label>

        </div>
    </div>
  )
}

export default Music