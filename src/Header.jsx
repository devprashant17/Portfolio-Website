import {useNavigate,useLocation} from 'react-router-dom'
import myLogo from "./assets/myLogo-removebg-preview.png";


export function Header({homeRef,aboutRef,skillRef,projectRef,footerRef}){
    const navigate = useNavigate();
    const location = useLocation();

  function scrollTo(ref){
    if(location.pathname!=='/'){
        navigate('/');
        setTimeout(()=>{
            ref.current?.scrollIntoView({behavior:"smooth"});
        },300)
    }
    else{
    ref.current?.scrollIntoView({behavior:"smooth"});
    }

  }
  return(
    <div style={{position:"fixed",top:0,left:0,marginBottom:60,width:"100%",zIndex:1000,height:70,display:"flex",justifyContent:"flex-start",alignItems:"center",backgroundColor:"black"}}>
        <img onClick={()=>{scrollTo(homeRef)}} src={myLogo} style={{height:40,marginLeft:70}}/>
        <div style={{marginLeft:50,width:1000,display:"flex",justifyContent:"space-around",alignItems:"center"}}>
          <span  onClick={()=>{scrollTo(homeRef)}} style={{cursor:"pointer",textDecoration:"none",color:"white"}}>Home</span>
          <span  onClick={()=>{scrollTo(aboutRef)}} style={{cursor:"pointer",textDecoration:"none",color:"white"}}>About</span>
          <span onClick={()=>{scrollTo(projectRef)}} style={{cursor:"pointer",textDecoration:"none",color:"white"}}>Projects</span>
          <span onClick={()=>{scrollTo(skillRef)}} style={{cursor:"pointer",textDecoration:"none",color:"white"}}>Skills</span>
          <span  onClick={()=>{navigate("/ioe/notes")}} style={{cursor:"pointer",textDecoration:"none",color:"white"}}>IOE Notes</span>
          <span  onClick={()=>{scrollTo(footerRef)}} style={{cursor:"pointer",textDecoration:"none",color:"white"}}>Contact</span>
        </div>
    </div >
  )
}