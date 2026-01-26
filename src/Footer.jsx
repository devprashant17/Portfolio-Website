import fbLogo from "./assets/fbLogo.png"
import igLogo from "./assets/ig.png"
import ytLogo from "./assets/ytLogo.png"
import linkedInLogo from "./assets/linkedInLogo.png"
import gitLogo from "./assets/gitLogo.png"
import mailLogo from "./assets/mailLogo.png"

export function Footer({footerRef}){
  return <div ref={footerRef} style={{display:"flex",flexDirection:"column",justifyContent:"center",alignItems:"center"}}>
    <hr style={{width:"98vw"}}/>
    <h1>Let's Work Together</h1>
    <p>I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.</p><p> Feel free to reach out!</p>
    
    <div>
      <a href={"https://www.facebook.com/prashant.karki.374/"} target="_blank"><img src={fbLogo} style={{height:30,width:30}}/> </a>
      <a href={"https://www.instagram.com/prashantk.17/"} target="_blank"> <img src={igLogo} style={{height:33,width:33}}/> </a>
      <a href={"https://www.youtube.com/@karkinexus"} target="_blank"> <img src={ytLogo} style={{height:33,width:33}}/> </a>
      <a href={"https://www.linkedin.com/in/prashant-karki-58122739b/"} target="_blank"> <img src={linkedInLogo} style={{height:33,width:33}}/> </a>
      <a href={"https://github.com/devprashant17"} target="_blank"> <img src={gitLogo} style={{height:30,width:30}}/> </a>
      <a href={"https://mail.google.com/mail/u/0/#inbox?compose=CllgCJfsdVTwzpbLxRjPsCTqSrxwSssLxBdqsfDrnHLKhSFkxkxGXFxxcvDQSXHJqgchpzbBTsB"} target="_blank"> <img src={mailLogo} style={{height:33,width:33}}/> </a>
    </div>

    <p>Prashant Karki. © All Rights Reserved.</p>
  
  </div>
}