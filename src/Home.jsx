import {useState} from 'react'
import mobileAppDesign from './assets/mobileAppDesign.webp'
import modernWebpage from './assets/modernWebpage.webp'
import todo from './assets/todo.webp'

export function Home({homeRef,aboutRef,skillRef,projectRef,footerRef,scrollTo}) {
  return <div  style={{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center"}}>
    <div ref={homeRef} style={{ position: "relative", top: "-80px", height: "1px" }}></div>
    <section  ><Introduction projectRef={projectRef}  footerRef={footerRef} scrollTo={scrollTo}/></section>
    <section ref={aboutRef}><AboutMe /> </section>
    <section ref={skillRef}><Skills /></section>
    <section ref={projectRef}><FeaturedProject /></section>
  </div>
}

function Introduction({projectRef,footerRef,scrollTo}){
  const [hover1,setHover1] = useState(false);
  const [hover,setHover] = useState(false);
  return(
    <div style={{marginTop:30,display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center"}}>
      <div>
        <span style={{fontSize:50,marginRight:50,color:"white"}} >Hi, I'm </span>
        <span style={{color:"#3e5ae6",fontSize:100}}>Prashant Karki</span>
      </div>
        <h3 style={{color:"#cc33a6",fontSize:40}}>Web Deveveloper and Tutor</h3>
        <p style={{fontSize:20}}>I build accessible, pixel-perfect digital experiences for the web.</p>
        <p style={{fontSize:20}}>I also teach maths for +2 passed students.</p>

        <div style={{marginTop:30,display:"flex",justifyContent:"center"}}>
          <div onClick={()=>{scrollTo(projectRef)}} onMouseEnter={()=>{setHover1(true)}}  onMouseLeave={()=>{setHover1(false)}} style={{cursor:"pointer",display:"flex",justifyContent:"center",marginRight:20,alignItems:"center",height:40,width:140,backgroundColor:hover1 ? "rgba(85, 230, 193,0.5)" : "rgb(85, 230, 193)",color:"white",border:hover1 ? "1px solid rgba(85, 230, 193,0.5)" : "1px solid rgb(85, 230, 193)",borderRadius:8}} ><b>View my Work</b></div>
          <div onClick={()=>{scrollTo(footerRef)}} onMouseEnter={()=>{setHover(true)}}  onMouseLeave={()=>{setHover(false)}} style={{display:"flex",justifyContent:"center",alignItems:"center",marginLeft:20,height:40,width:140,backgroundColor:hover ? "#55E6C1":"white", color:hover ? "white": "#55E6C1",cursor:"pointer",border:"1px solid #55E6C1",borderRadius:8}}><b>Get In Touch</b></div>
        </div><br />
      </ div>

  )
}


function AboutMe(){
  return (
  <div style={{marginTop:150,display:'flex',flexDirection:"column",width:600,justifyContent:"center",alignItems:"center"}}>
  <h1 style={{color:"white"}}><b>About Me</b></h1> 
  <p style={{fontSize:18}}>
I'm a passionate developer and designer with a keen eye for detail and a love for creating exceptional digital experiences.<br />With years of experience in web development, I specialize in turning complex problems into simple, beautiful solutions.<br /><br />
When I'm not coding, you can find me exploring new technologies, contributing to open-source projects, or sharing my knowledge with the developer community.</p>  
  </div>
  )
}

function Skills(){
  return(
    <div style={{marginTop:100}}>
      <h1 style={{display:"flex",justifyContent:"center",alignItems:"center",color:"white"}}>Skills & Expertise</h1>
      <div style={{display:"flex"}}>
        <SkillCard title={"Frontend"} skill1={"REACT"} skill2={"TypeScript"} skill3={"Tailwind CSS"} skill4={"Next.js"} skill5={"HTML/CSS"} skill6={"JavaScript"}/>
        <SkillCard title={"Backend"} skill1={"Node.js"} skill2={"Python"} skill3={"Rest APIs"} skill4={"Nest.js"} skill5={"PostgreSQL"} skill6={"MongoDB"}/>
        <SkillCard title={"Other tools"} skill1={"Git"} skill2={"Figma"} skill3={"Docker"} skill4={"AWS"} skill5={"CI/CD"} skill6={"Agile"}/>
      </div>
    </div>
  )
}

function SkillCard(props){
  return <div style={{margin:50,padding:20,width:320,backgroundColor:"#f1f2f6",border:"1px solid gray",borderRadius:10,display:"flex",flexDirection:"column"}}>
    <p style={{paddingBottom:10,color:"black",fontSize:20}}>{props.title} </p>
    <div style={{marginBottom:30}}>
      <span style={{margin:5,padding:10,backgroundColor:"#cef6df",borderRadius:10,color:"#2fd373"}}>{props.skill1}</span>
      <span style={{margin:5,padding:10,backgroundColor:"#cef6df",borderRadius:10,color:"#2fd373"}}>{props.skill2}</span>
      <span style={{margin:5,padding:10,backgroundColor:"#cef6df",borderRadius:10,color:"#2fd373"}}>{props.skill3}</span>
    </div>
    <div style={{marginBottom:30}}>
      <span style={{margin:5,padding:10,backgroundColor:"#cef6df",borderRadius:10,color:"#2fd373"}}>{props.skill4}</span>
      <span style={{margin:5,padding:10,backgroundColor:"#cef6df",borderRadius:10,color:"#2fd373"}}>{props.skill5}</span>
      <span style={{margin:5,padding:10,backgroundColor:"#cef6df",borderRadius:10,color:"#2fd373"}}>{props.skill6}</span>
  </div>

  </div>
}

function FeaturedProject(){
return(
  <div style={{marginTop:100}}>
    <h1 style={{display:"flex",justifyContent:"center",alignItems:"center",color:"white"}}>Featured Projects</h1>
    <div style={{display:"flex"}}>
      <ProjectCard image={modernWebpage} title={"Modern Web Application"} description={"A full-stack web application built with React and Node.js, featuring real-time updates and a beautiful responsive design."} />
      <ProjectCard image={mobileAppDesign} title={"Mobile App Design"} description={"A sleek mobile application interface designed in Figma and built with React Native, focused on user experience and accessibility."} />
      <ProjectCard image={todo} title={"To Do App"} description={"A sleek mobile application interface designed in Figma and built with React Native, focused on user experience and accessibility."} />
    </div>
  </div>
)

}

function ProjectCard(props){
  return <div style={{overflow:"hidden",margin:50,width:320,backgroundColor:"#f1f2f6",border:"1px solid gray",borderRadius:10,display:"flex",flexDirection:"column"}}>
    <img src={props.image} style={{height:200}} alt=""/>
    <div style={{padding:15}}>
      <p style={{paddingBottom:5,color:"black",fontSize:20}}>{props.title} </p>
      <p style={{paddingBottom:10,color:"black",fontSize:18,color:"gray"}}>{props.description} </p>
      <a href="#">Link to the project on Github</a>
    </div>
    
  </div>
}