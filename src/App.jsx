import {useRef} from 'react';
import {BrowserRouter,Routes,Route} from "react-router-dom";
import {Header} from './Header'
import {Home} from './Home'
import {Footer} from './Footer'
import {IoeNotes} from './IoeNotes'

function App() {
  const homeRef = useRef(null);
  const aboutRef = useRef(null);
  const projectRef = useRef(null);
  const footerRef = useRef(null);
  const skillRef = useRef(null);

  return (
    <>
      <BrowserRouter>
        <Header homeRef={homeRef} aboutRef={aboutRef} skillRef={skillRef} projectRef={projectRef}  footerRef={footerRef}/>
        <div style={{height:60}}></div>
        <Routes>
          <Route path="/" element={<>
            <Home homeRef={homeRef} aboutRef={aboutRef} skillRef={skillRef} projectRef={projectRef}/>
            <Footer footerRef={footerRef}/>
            </>}
          />
          <Route path="/ioe/notes" element={<IoeNotes />} />
        </Routes>
      </BrowserRouter> 
    </>
  )
}

export default App
