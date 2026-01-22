import {useState} from 'react';
import myLogo from "./assets/myLogo.png"
import {BrowserRouter,Routes,Route,Link} from "react-router-dom";

function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
        <div style={{height:60}}></div>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/project" element={<Project />} />
          <Route path="/ioe/notes" element={<IoeNotes />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </BrowserRouter> 
    </>
  )
}

function Header(){
  return(
    <div style={{marginBottom:60,position:"fixed",width:"100%",zIndex:1000,height:60,border:"2px solid black",display:"flex",justifyContent:"flex-start",alignItems:"center",backgroundColor:"black"}}>
        <img src={myLogo} style={{height:40,marginLeft:70}}/>
        <div style={{marginLeft:50,width:1000,display:"flex",justifyContent:"space-around",alignItems:"center"}}>
          <Link to={"/"} style={{textDecoration:"none",color:"rgb(199, 196, 196)"}}>Home</Link>
          <Link to={"/about"} style={{textDecoration:"none",color:"rgb(199, 196, 196)"}}>About</Link>
          <Link to={"/project"} style={{textDecoration:"none",color:"rgb(199, 196, 196)"}}>Project</Link>
          <Link to={"/ioe/notes"} style={{textDecoration:"none",color:"rgb(199, 196, 196)"}}>IOE Notes</Link>
          <Link to={"/contact"} style={{textDecoration:"none",color:"rgb(199, 196, 196)"}}>Contact</Link>
        </div>
    </div >
  )
}

function Home() {
  return <>
    <Introduction />
  </>;
}

function About() {
  return <>
    <h2>About</h2>
  </>
}

function Project() {
  return <>
    <h2>Project</h2>
  </ >
}

function IoeNotes() {
  return <>
  <h2>IOE Notes</h2>
  </>
}

function Contact() {
  return <>
  <h2>Contact</h2>
  </>
}

function Introduction(){
  const [hover1,setHover1] = useState(false);
  const [hover,setHover] = useState(false);
  return(
    <div style={{marginTop:30,display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center"}}>
      <div>
        <span style={{fontSize:50,marginRight:50}} >Hi, I'm </span>
        <span style={{color:"#3e5ae6",fontSize:100}}>Prashant Karki</span>
      </div>
        <h3 style={{color:"#cc33a6",fontSize:40}}>Web Deveveloper and Tutor</h3>
        <p style={{fontSize:20}}>I build accessible, pixel-perfect digital experiences for the web.</p>
        <p style={{fontSize:20}}>I also teach maths for +2 passed students.</p>

        <div style={{marginTop:30,display:"flex",justifyContent:"center"}}>
          <div onMouseEnter={()=>{setHover1(true)}}  onMouseLeave={()=>{setHover1(false)}} style={{cursor:"pointer",display:"flex",justifyContent:"center",marginRight:20,alignItems:"center",height:40,width:140,backgroundColor:hover1 ? "rgba(85, 230, 193,0.5)" : "rgb(85, 230, 193)",color:"white",border:hover1 ? "1px solid rgba(85, 230, 193,0.5)" : "1px solid rgb(85, 230, 193)",borderRadius:8}} ><b>View my Work</b></div>
          <div onMouseEnter={()=>{setHover(true)}}  onMouseLeave={()=>{setHover(false)}} style={{display:"flex",justifyContent:"center",alignItems:"center",marginLeft:20,height:40,width:140,backgroundColor:hover ? "#55E6C1":"white", color:hover ? "white": "#55E6C1",cursor:"pointer",border:"1px solid #55E6C1",borderRadius:8}}><b>Get In Touch</b></div>
        </div><br />
      </ div>

  )
}

export default App
