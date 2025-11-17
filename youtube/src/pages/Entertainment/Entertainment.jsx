import React from 'react'
import './Entertainment.css'
import logo1 from "../../assets/Tseries.jpg"
import logo2 from "../../assets/SunTv.jpg"
import Nav from '../../Components/Navbar/Nav.jsx'

const Entertainment = () => {
  return (
    <div className='.home-layout'>
      <Nav />
       <div className="content-area">
           <label><iframe
             src='https://www.youtube.com/embed/KgpnfT5bgLY?list=RDKgpnfT5bgLY'
             className="video"
             allowFullScreen/><br></br>
             <div className='title'><img src={logo1} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
             <h3>Jana Nayagan – Thalapathy Kacheri Lyric Video| Thalapathy Vijay| H Vinoth| Anirudh| Pooja Hegde| KVN</h3></div>
             <b style={{margin:"40px"}}>T-Series</b><br></br><span style={{margin:"40px"}}>307M subscribers</span></label>
       
           <label><iframe
           src='https://www.youtube.com/embed/Po3jStA673E'
           className='video'
           allowFullScreen/><br></br>
           <div className='title'><img src={logo2} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
           <h3>LEO - Official Trailer | Thalapathy Vijay | Lokesh Kanagaraj | Anirudh Ravichander</h3></div>
           <b style={{margin:"40px"}}>Sun-TV</b><br></br><span style={{margin:"40px"}}>31.7M subscribers</span></label>
           
           <label><iframe
             src='https://www.youtube.com/embed/pwjtJnLlVjs'
             className="video"
             allowFullScreen/><br></br>
             <div className='title'><img src={logo1} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
             <h3>VARANASI to the WORLD - Mahesh Babu | Priyanka Chopra | Prithviraj | SS Rajamouli |MM Keeravaani</h3></div>
             <b style={{margin:"40px"}}>T-Series</b><br></br><span style={{margin:"40px"}}>307M subscribers</span></label>
       
             <label><iframe
           src='https://www.youtube.com/embed/Y5BeWdODPqo'
           className='video'
           allowFullScreen/><br></br>
           <div className='title'><img src={logo2} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
           <h3>JAILER - Official ShowCase | Superstar Rajinikanth | Sun Pictures | Anirudh | Nelson</h3></div>
           <b style={{margin:"40px"}}>Sun-TV</b><br></br><span style={{margin:"40px"}}>31.7M subscribers</span></label>
       
           <label><iframe
             src='https://www.youtube.com/embed/jxCRlebiebw'
             className="video"
             allowFullScreen/><br></br>
             <div className='title'><img src={logo1} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
             <h3>The GOAT (Official Trailer) Tamil: Thalapathy Vijay | Venkat Prabhu | Yuvan Shankar Raja | T-Series</h3></div>
             <b style={{margin:"40px"}}>T-Series</b><br></br><span style={{margin:"40px"}}>307M subscribers</span></label>
       
             <label><iframe
           src='https://www.youtube.com/embed/MJxEQPMh_io'
           className='video'
           allowFullScreen/><br></br>
           <div className='title'><img src={logo2} style={{width:"40px", height:"35px",borderRadius:"50%"}}></img>
           <h3>Anjaan - Official Trailer | Suriya, Samantha | Yuvan Shankar Raja</h3></div>
           <b style={{margin:"40px"}}>Sun-TV</b><br></br><span style={{margin:"40px"}}>31.7M subscribers</span></label>
         </div>
    </div>
  )
}

export default Entertainment