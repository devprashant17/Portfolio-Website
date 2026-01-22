import myLogo from "./assets/myLogo.png"
import {BrowserRouter,Routes,Route,Link} from "react-router-dom";

function App() {
  return (
    <>
      <BrowserRouter>
        <Header />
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
    <div style={{height:60,border:"2px solid black",display:"flex",justifyContent:"flex-start",alignItems:"center"}}>
        <img src={myLogo} style={{height:40,marginLeft:70}}/>
        <div style={{marginLeft:50,width:1000,display:"flex",justifyContent:"space-around",alignItems:"center"}}>
          <Link to={"/"} style={{textDecoration:"none",color:"black"}}>Home</Link>
          <Link to={"/about"} style={{textDecoration:"none",color:"black"}}>About</Link>
          <Link to={"/project"} style={{textDecoration:"none",color:"black"}}>Project</Link>
          <Link to={"/ioe/notes"} style={{textDecoration:"none",color:"black"}}>IOE Notes</Link>
          <Link to={"/contact"} style={{textDecoration:"none",color:"black"}}>Contact</Link>
        </div>
    </div >
  )
}

function Home() {
  return <h2>Home</h2>;
}

function About() {
  return <h2>About</h2>;
}

function Project() {
  return <h2>Project</h2>;
}

function IoeNotes() {
  return <h2>IOE Notes</h2>;
}

function Contact() {
  return <h2>Contact</h2>;
}

export default App
