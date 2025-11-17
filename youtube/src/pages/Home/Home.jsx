import React from 'react'
import './Home.css'
import Nav from '../../Components/Navbar/Nav.jsx'
import logo1 from "../../assets/Tseries.jpg"
import logo2 from "../../assets/SunTv.jpg"
import logo3 from "../../assets/glogo1.jpg"
import logo4 from "../../assets/glogo2.jpg"
import logo5 from "../../assets/Thinkmusic.jpg"
import logo6 from "../../assets/WION.jpg"
import logo7 from "../../assets/TOI.jpg"
import logo8 from "../../assets/ICC.jpg"
import logo9 from "../../assets/Asian.webp"
import logo10 from "../../assets/isane.jpg"
import logo11 from "../../assets/Madan.jpg"

const Home = () => {
  return (
    <div className="home-layout">
      <Nav />
      <div className="content-area">
        <label><iframe
          src='https://www.youtube.com/embed/VQpTVVsNHQs'
          className="video"
          allowFullScreen /><br></br>
          <div className='title'><img src={logo8} style={{ width: "40px", height: "35px", borderRadius: "50%" }}></img>
            <h3>Glenn Maxwell produces one of the greatest ODI knocks of all-time | CWC23</h3></div>
          <b style={{ margin: "40px" }}>ICC</b><br></br><span style={{ margin: "40px" }}>12M subscribers</span></label>

        <label><iframe
          src='https://www.youtube.com/embed/WQdqgrWvy6g'
          className='video'
          allowFullScreen /><br></br>
          <div className='title'><img src={logo9} style={{ width: "40px", height: "35px", borderRadius: "50%" }}></img>
            <h3>Super11 Asia Cup 2023 | Super 4 | Pakistan vs India | Full Match Highlights</h3></div>
          <b style={{ margin: "40px" }}>Asian Cricket Council</b><br></br><span style={{ margin: "40px" }}>5M subscribers</span></label>

        <label><iframe
          src='https://www.youtube.com/embed/0j2CV-__V48'
          className="video"
          allowFullScreen /><br></br>
          <div className='title'><img src={logo8} style={{ width: "40px", height: "35px", borderRadius: "50%" }}></img>
            <h3>Every unplayable delivery from Cricket World Cup 2023 💫</h3></div>
          <b style={{ margin: "40px" }}>ICC</b><br></br><span style={{ margin: "40px" }}>12M subscribers</span></label>

        <label><iframe
          src='https://www.youtube.com/embed/F0_aypvtW8Y'
          className='video'
          allowFullScreen /><br></br>
          <div className='title'><img src={logo8} style={{ width: "40px", height: "35px", borderRadius: "50%" }}></img>
            <h3>The Best Yorkers of the 2019 CWC! | Unplayable Deliveries | ICC Cricket World Cup 2019</h3></div>
          <b style={{ margin: "40px" }}>ICC</b><br></br><span style={{ margin: "40px" }}>12M subscribers</span></label>

        <label><iframe
          src='https://www.youtube.com/embed/q4ymqBnJUQI'
          className="video"
          allowFullScreen /><br></br>
          <div className='title'><img src={logo9} style={{ width: "40px", height: "35px", borderRadius: "50%" }}></img>
            <h3>Vaibha Suryavanshi's 50 Moment | India 'A' vs UAE | DP World Asia Cup Rising Stars 2025</h3></div>
          <b style={{ margin: "40px" }}>Asian Cricket Council</b><br></br><span style={{ margin: "40px" }}>5M subscribers</span></label>

        <label><iframe
          src='https://www.youtube.com/embed/vdNrPdeEuYQ'
          className='video'
          allowFullScreen /><br></br>
          <div className='title'><img src={logo9} style={{ width: "40px", height: "35px", borderRadius: "50%" }}></img>
            <h3>Super11 Asia Cup 2023 | Final | India vs Sri Lanka | Highlights</h3></div>
          <b style={{ margin: "40px" }}>Asian Cricket Council</b><br></br><span style={{ margin: "40px" }}>5M subscribers</span></label>

        <label><iframe
          src='https://www.youtube.com/embed/KgpnfT5bgLY?list=RDKgpnfT5bgLY'
          className="video"
          allowFullScreen /><br></br>
          <div className='title'><img src={logo1} style={{ width: "40px", height: "35px", borderRadius: "20%" }}></img>
            <h3>Jana Nayagan – Thalapathy Kacheri Lyric Video| Thalapathy Vijay| H Vinoth| Anirudh| Pooja Hegde| KVN</h3></div>
          <b style={{ margin: "40px" }}>T-Series</b><br></br><span style={{ margin: "40px" }}>307M subscribers</span></label>

        <label><iframe
          src='https://www.youtube.com/embed/Po3jStA673E'
          className='video'
          allowFullScreen /><br></br>
          <div className='title'><img src={logo2} style={{ width: "40px", height: "35px", borderRadius: "50%" }}></img>
            <h3>LEO - Official Trailer | Thalapathy Vijay | Lokesh Kanagaraj | Anirudh Ravichander</h3></div>
          <b style={{ margin: "40px" }}>Sun-TV</b><br></br><span style={{ margin: "40px" }}>31.7M subscribers</span></label>

        <label><iframe
          src='https://www.youtube.com/embed/pwjtJnLlVjs'
          className="video"
          allowFullScreen /><br></br>
          <div className='title'><img src={logo1} style={{ width: "40px", height: "35px", borderRadius: "20%" }}></img>
            <h3>VARANASI to the WORLD - Mahesh Babu | Priyanka Chopra | Prithviraj | SS Rajamouli |MM Keeravaani</h3></div>
          <b style={{ margin: "40px" }}>T-Series</b><br></br><span style={{ margin: "40px" }}>307M subscribers</span></label>

        <label><iframe
          src='https://www.youtube.com/embed/Y5BeWdODPqo'
          className='video'
          allowFullScreen /><br></br>
          <div className='title'><img src={logo2} style={{ width: "40px", height: "35px", borderRadius: "50%" }}></img>
            <h3>JAILER - Official ShowCase | Superstar Rajinikanth | Sun Pictures | Anirudh | Nelson</h3></div>
          <b style={{ margin: "40px" }}>Sun-TV</b><br></br><span style={{ margin: "40px" }}>31.7M subscribers</span></label>

        <label><iframe
          src='https://www.youtube.com/embed/jxCRlebiebw'
          className="video"
          allowFullScreen /><br></br>
          <div className='title'><img src={logo1} style={{ width: "40px", height: "35px", borderRadius: "20%" }}></img>
            <h3>The GOAT (Official Trailer) Tamil: Thalapathy Vijay | Venkat Prabhu | Yuvan Shankar Raja | T-Series</h3></div>
          <b style={{ margin: "40px" }}>T-Series</b><br></br><span style={{ margin: "40px" }}>307M subscribers</span></label>

        <label><iframe
          src='https://www.youtube.com/embed/MJxEQPMh_io'
          className='video'
          allowFullScreen /><br></br>
          <div className='title'><img src={logo2} style={{ width: "40px", height: "35px", borderRadius: "50%" }}></img>
            <h3>Anjaan - Official Trailer | Suriya, Samantha | Yuvan Shankar Raja</h3></div>
          <b style={{ margin: "40px" }}>Sun-TV</b><br></br><span style={{ margin: "40px" }}>31.7M subscribers</span></label>

        <label><iframe
          src='https://www.youtube.com/embed/4Bsc2uI_LsM?list=RD4Bsc2uI_LsM'
          className="video"
          allowFullScreen /><br></br>
          <div className='title'><img src={logo5} style={{ width: "40px", height: "35px", borderRadius: "50%" }}></img>
            <h3>Oorum Blood | Dude | Pradeep Ranganathan, Mamitha | Sai Abhyankkar| Keerthiswaran|Paal Dabba| Mythri</h3></div>
          <b style={{ margin: "40px" }}>Think Music India</b><br></br><span style={{ margin: "40px" }}>21.8M subscribers</span></label>

        <label><iframe
          src='https://www.youtube.com/embed/7CajfS_iVQM?list=RD7CajfS_iVQM'
          className='video'
          allowFullScreen /><br></br>
          <div className='title'><img src={logo2} style={{ width: "40px", height: "35px", borderRadius: "50%" }}></img>
            <h3>Thaai Kelavi - Official Video Song | Thiruchitrambalam | Dhanush | Anirudh | Sun Pictures</h3></div>
          <b style={{ margin: "40px" }}>Sun TV</b><br></br><span style={{ margin: "40px" }}>31.7M subscribers</span></label>

        <label><iframe
          src='https://www.youtube.com/embed/sWT7S6T0Qzw?list=RDsWT7S6T0Qzw'
          className="video"
          allowFullScreen /><br></br>
          <div className='title'><img src={logo5} style={{ width: "40px", height: "35px", borderRadius: "50%" }}></img>
            <h3>Pottala Muttaye | Thalaivan Thalaivii | Vijay Sethupathi,Nithya Menen |Pandiraaj |Santhosh Narayanan</h3></div>
          <b style={{ margin: "40px" }}>Think Music India</b><br></br><span style={{ margin: "40px" }}>21.8M subscribers</span></label>

        <label><iframe
          src='https://www.youtube.com/embed/cEWwJxEq9Lg?list=RDcEWwJxEq9Lg'
          className='video'
          allowFullScreen /><br></br>
          <div className='title'><img src={logo2} style={{ width: "40px", height: "35px", borderRadius: "50%" }}></img>
            <h3>Megham Karukatha - Official Video Song | Thiruchitrambalam | Dhanush | Anirudh | Sun Pictures</h3></div>
          <b style={{ margin: "40px" }}>Sun TV</b><br></br><span style={{ margin: "40px" }}>31.7M subscribers</span></label>

        <label><iframe
          src='https://www.youtube.com/embed/BAOdoV7jQVo?list=RDBAOdoV7jQVo'
          className="video"
          allowFullScreen /><br></br>
          <div className='title'><img src={logo5} style={{ width: "40px", height: "35px", borderRadius: "50%" }}></img>
            <h3>Rise Of Dragon - Video Song | Dragon | Pradeep Ranganathan | Ashwath Marimuthu | Leon James | AGS</h3></div>
          <b style={{ margin: "40px" }}>Think Music India</b><br></br><span style={{ margin: "40px" }}>21.8M subscribers</span></label>

        <label><iframe
          src='https://www.youtube.com/embed/RgOEKdA2mlw?list=RDRgOEKdA2mlw'
          className='video'
          allowFullScreen /><br></br>
          <div className='title'><img src={logo2} style={{ width: "40px", height: "35px", borderRadius: "50%" }}></img>
            <h3>Water Packet - Video Song | RAAYAN | Dhanush | Sun Pictures | A.R. Rahman | Santhosh Narayanan</h3></div>
          <b style={{ margin: "40px" }}>Sun TV</b><br></br><span style={{ margin: "40px" }}>31.7M subscribers</span></label>

        <label><iframe
          src='https://www.youtube.com/embed/AP4_9C-_oac?list=RDNSAP4_9C-_oac'
          className="video"
          allowFullScreen /><br></br>
          <div className='title'><img src={logo6} style={{ width: "40px", height: "35px", borderRadius: "50%" }}></img>
            <h3>Russia-Ukraine War: Thermal Power Plant In Kyiv, Kharkiv, Donetsk Oblast Damaged | WION</h3></div>
          <b style={{ margin: "40px" }}>WION</b><br></br><span style={{ margin: "40px" }}>10.2M subscribers</span></label>

        <label><iframe
          src='https://www.youtube.com/embed/Ck2HRx-2CmA'
          className='video'
          allowFullScreen /><br></br>
          <div className='title'><img src={logo7} style={{ width: "40px", height: "35px", borderRadius: "50%" }}></img>
            <h3>‘Kyiv’s Military Power Centre Bombed’: Russian Blitz ‘Kills 8,200+ Ukrainian Soldiers In Just…</h3></div>
          <b style={{ margin: "40px" }}>Times Of India</b><br></br><span style={{ margin: "40px" }}>5.66M subscribers</span></label>

        <label><iframe
          src='https://www.youtube.com/embed/IAECT14kH5o?list=RDNSIAECT14kH5o'
          className="video"
          allowFullScreen /><br></br>
          <div className='title'><img src={logo6} style={{ width: "40px", height: "35px", borderRadius: "50%" }}></img>
            <h3>Russia-Ukraine War: Putin Unleashes 150,000 Troops on Pokrovsk | WORLD DNA</h3></div>
          <b style={{ margin: "40px" }}>WION</b><br></br><span style={{ margin: "40px" }}>10.2M subscribers</span></label>

        <label><iframe
          src='https://www.youtube.com/embed/Ygf0Z0thwk0'
          className='video'
          allowFullScreen /><br></br>
          <div className='title'><img src={logo7} style={{ width: "40px", height: "35px", borderRadius: "50%" }}></img>
            <h3>'History Won't Judge...': Top Foreign Affairs Expert Slams Trump Over Tariffs, Shares Advice To Modi</h3></div>
          <b style={{ margin: "40px" }}>Times Of India</b><br></br><span style={{ margin: "40px" }}>5.66M subscribers</span></label>

        <label><iframe
          src='https://www.youtube.com/embed/omBBtIM1zsE'
          className="video"
          allowFullScreen /><br></br>
          <div className='title'><img src={logo6} style={{ width: "40px", height: "35px", borderRadius: "50%" }}></img>
            <h3>Israel-Hamas War: Biden Will Keep Pressing Diplomatic Efforts In Gaza, Lebanon | WION World DNA</h3></div>
          <b style={{ margin: "40px" }}>WION</b><br></br><span style={{ margin: "40px" }}>10.2M subscribers</span></label>

        <label><iframe
          src='https://www.youtube.com/embed/N3xDYtHmQnk'
          className='video'
          allowFullScreen /><br></br>
          <div className='title'><img src={logo7} style={{ width: "40px", height: "35px", borderRadius: "50%" }}></img>
            <h3>'Trump Tariffs May Backfire': Ex-US Trade Official Issues Stark Warning For U.S Inflation, Economy</h3></div>
          <b style={{ margin: "40px" }}>Times Of India</b><br></br><span style={{ margin: "40px" }}>5.66M subscribers</span></label>

        <label><iframe
          src='https://www.youtube.com/embed/ga7vHbE4YiI'
          className="video"
          allowFullScreen /><br></br>
          <div className='title'><img src={logo3} style={{ width: "40px", height: "35px", borderRadius: "50%" }}></img>
            <h3>😜யாரு சாமி இவன்??🤔|Free Fire Attacking Squad Ranked GamePlay Tamil|Ranked | Tips&TRicks Tamil</h3></div>
          <b style={{ margin: "40px" }}>Gaming Tamilan</b><br></br><span style={{ margin: "40px" }}>300M subscribers</span></label>

        <label><iframe
          src='https://www.youtube.com/embed/JJTRUrc531o'
          className='video'
          allowFullScreen /><br></br>
          <div className='title'><img src={logo4} style={{ width: "40px", height: "35px", borderRadius: "50%" }}></img>
            <h3>💥 Facecam Video 1vs1 Warloop vs Hariscar 💥 // Most Awaited Match // FreeFire</h3></div>
          <b style={{ margin: "40px" }}>Harish Scar</b><br></br><span style={{ margin: "40px" }}>287M subscribers</span></label>

        <label><iframe
          src='https://www.youtube.com/embed/8Sc27BGlWAk'
          className="video"
          allowFullScreen /><br></br>
          <div className='title'><img src={logo3} style={{ width: "40px", height: "35px", borderRadius: "50%" }}></img>
            <h3>Tharamana Sambavam🔥|Free Fire Attacking Squad Ranked GamePlay Tamil | Ranked |Tips&TRicks Tamil</h3></div>
          <b style={{ margin: "40px" }}>Gaming Tamilan</b><br></br><span style={{ margin: "40px" }}>300M subscribers</span></label>

        <label><iframe
          src='https://www.youtube.com/embed/ca2NB1syuxI'
          className='video'
          allowFullScreen /><br></br>
          <div className='title'><img src={logo4} style={{ width: "40px", height: "35px", borderRadius: "50%" }}></img>
            <h3>💥 Gaming Tamizhan 1 vs 1 Hari scar 💥 Onetap Challenge All Gun // FreeFire ❤ Advance Happy Pongal ❤</h3></div>
          <b style={{ margin: "40px" }}>Harish Scar</b><br></br><span style={{ margin: "40px" }}>287M subscribers</span></label>

        <label><iframe
          src='https://www.youtube.com/embed/OQ4excS3cCY'
          className="video"
          allowFullScreen /><br></br>
          <div className='title'><img src={logo3} style={{ width: "40px", height: "35px", borderRadius: "50%" }}></img>
            <h3>😜யாரு சாமி இவன்??🤔|Free Fire Attacking Squad Ranked GamePlay Tamil|Ranked | Tips&TRicks Tamil</h3></div>
          <b style={{ margin: "40px" }}>Gaming Tamilan</b><br></br><span style={{ margin: "40px" }}>300M subscribers</span></label>

        <label><iframe
          src='https://www.youtube.com/embed/UyaZVT5GXVI'
          className='video'
          allowFullScreen /><br></br>
          <div className='title'><img src={logo4} style={{ width: "40px", height: "35px", borderRadius: "50%" }}></img>
            <h3>💥 New Tips And Tricks 3 Step Only Handcam Onetap💥 // FreeFire</h3></div>
          <b style={{ margin: "40px" }}>Harish Scar</b><br></br><span style={{ margin: "40px" }}>287M subscribers</span></label>

        <label><iframe
          src='https://www.youtube.com/embed/EiOSRml50FE'
          className="video"
          allowFullScreen /><br></br>
          <div className='title'><img src={logo10} style={{ width: "40px", height: "35px", borderRadius: "50%" }}></img>
            <h3>The Most Advanced Space Probes For Interstellar Travel</h3></div>
          <b style={{ margin: "40px" }}>Insane Curiosity</b><br></br><span style={{ margin: "40px" }}>613K subscribers</span></label>

        <label><iframe
          src='https://www.youtube.com/embed/Zu-GEGWKLZQ'
          className='video'
          allowFullScreen /><br></br>
          <div className='title'><img src={logo11} style={{ width: "40px", height: "35px", borderRadius: "50%" }}></img>
            <h3>We Are Not SAFE?! 😨 | Madan Gowri | MG Squad 🖖🏻</h3></div>
          <b style={{ margin: "40px" }}>Madan Gowri</b><br></br><span style={{ margin: "40px" }}>8.45M subscribers</span></label>

        <label><iframe
          src='https://www.youtube.com/embed/w5XJIrNxwXs'
          className="video"
          allowFullScreen /><br></br>
          <div className='title'><img src={logo10} style={{ width: "40px", height: "35px", borderRadius: "50%" }}></img>
            <h3>How Long Would It Take Us To Reach The Andromeda Galaxy?</h3></div>
          <b style={{ margin: "40px" }}>Insane Curiosity</b><br></br><span style={{ margin: "40px" }}>613k subscribers</span></label>

        <label><iframe
          src='https://www.youtube.com/embed/sQPYGs9uC7s'
          className='video'
          allowFullScreen /><br></br>
          <div className='title'><img src={logo11} style={{ width: "40px", height: "35px", borderRadius: "50%" }}></img>
            <h3>மனிதனை மிஞ்சும் AI | Madan Gowri Clips</h3></div>
          <b style={{ margin: "40px" }}>Madan Gowri</b><br></br><span style={{ margin: "40px" }}>8.45M subscribers</span></label>

        <label><iframe
          src='https://www.youtube.com/embed/Oa9aWdcCC4o'
          className="video"
          allowFullScreen /><br></br>
          <div className='title'><img src={logo10} style={{ width: "40px", height: "35px", borderRadius: "50%" }}></img>
            <h3>The World in 2050: Future Technology</h3></div>
          <b style={{ margin: "40px" }}>Insane Curiosity</b><br></br><span style={{ margin: "40px" }}>613k subscribers</span></label>

        <label><iframe
          src='https://www.youtube.com/embed/Pn1u5fGQy-M'
          className='video'
          allowFullScreen /><br></br>
          <div className='title'><img src={logo11} style={{ width: "40px", height: "35px", borderRadius: "50%" }}></img>
            <h3>World’s First AI Baby Born 🤯 Explained! | Madan Gowri | Tamil | MG Squad 🖖🏻</h3></div>
          <b style={{ margin: "40px" }}>Madan Gowri</b><br></br><span style={{ margin: "40px" }}>8.45M subscribers</span></label>
      </div>
    </div>
  )
}
export default Home
