import {useRef} from 'react';
import {BrowserRouter,Routes,Route} from "react-router-dom";
import {useLocation,useNavigate} from 'react-router-dom'
import {Header} from './Header'
import {Home} from './Home'
import {Footer} from './Footer'
import {IoeNotes} from './IoeNotes'

function App() {
 
  return (
    <>
      <BrowserRouter>
        <AppInner />
      </BrowserRouter> 
    </>
  )
}

function AppInner(){
   const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const projectRef = useRef(null);
  const footerRef = useRef(null);
  const skillRef = useRef(null);

    const location = useLocation();
    const navigate = useNavigate();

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

return <>
              <Header homeRef={homeRef} aboutRef={aboutRef} skillRef={skillRef} projectRef={projectRef}  footerRef={footerRef} scrollTo={scrollTo}/>
        <div style={{height:60}}></div>
        <Routes>
          <Route path="/" element={<>
            <Home homeRef={homeRef} aboutRef={aboutRef} skillRef={skillRef} projectRef={projectRef} footerRef={footerRef} scrollTo={scrollTo}/>
            <Footer footerRef={footerRef}/>
            </>}
          />
          <Route path="/ioe/notes" element={<IoeNotes />} />
        </Routes>
</>

}
export default App
