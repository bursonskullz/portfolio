import './App.css';
import {useState} from 'react';
import {MakeHeader, MakeAboutMeTab, MakeInformationPage, MakeFooter} from './module.js';

function App() {
  const [mainPage, setMainPage] = useState(true);
  const [gitHub, setGithub] = useState(null);
  const [art, setArt] = useState(null);
  const [work,setWork] = useState(null);
  const [research, setResearch] = useState(false);
  const [skills, setSkills] = useState(false);
  const [contact, setContact] = useState(false);
  const [about, setAbout] = useState(false);
  const [lJourn, setLJourn] = useState(false);
  const [achieveAndAwards, setAchieveAndAwards] = useState(false);
  return (
    <>
      <MakeHeader
       skills = {skills}
       setSkills = {setSkills}
       contact = {contact}
       setContact = {setContact}
       about = {about}
       setAbout = {setAbout}
       lJourn = {lJourn}
       setLJourn = {setLJourn}
       achieveAndAwards = {achieveAndAwards}
       setAchieveAndAwards = {setAchieveAndAwards}
      />

      <MakeAboutMeTab
        skills = {skills}
        about = {about}
        contact = {contact}
        lJourn = {lJourn}
        achieveAndAwards = {achieveAndAwards}
      />
      <MakeInformationPage
        mainPage = {mainPage}
        setMainPage = {setMainPage}
        gitHub = {gitHub}
        setGithub = {setGithub}
        art = {art}
        setArt = {setArt}
        work = {work}
        setWork = {setWork}
        research = {research}
        setResearch = {setResearch}
      />
      <MakeFooter/>
    </>
  );
}

export default App;
