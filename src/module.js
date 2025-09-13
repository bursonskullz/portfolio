import profPhoto from ".//images/profilePhoto.png";
import gitHubPhoto from ".//images/blankCode.png";
import researchPhoto from ".//images/bakgroundBlank2.png";
import artPhoto from ".//images/projectBack4.png";
import workPhoto from ".//images/work.png";
import {useState} from 'react';
import {myPubs, workHistory} from './myPubs.js';

let myRepos = [];
const gitHubUserName = 'bursonskullz'; 
//let isSkills = false; // initialize skillz

////////////////////////////AI/////////////////////////
const importAll = (r) => {
  return r.keys().map(r);
};

const artWork = importAll(
  require.context('.//images/Art', false, /\.(png|jpe?g|svg|gif)$/)
);


const MakeArtElement = (image, index) => {
  return (
    <img
      key={image}
      src={image}
      alt={`NFT ${index + 1}`}
      className="nftImage"
    />
  );
};
////////////////////////////////AI///////////////////////////

const getMyRepositories = async (user) =>{
	try{
		const gitAPI = `https://api.github.com/users/${user}/repos`;
		const result = await fetch(gitAPI);
		if(result.ok){
			return await result.json();
		}else{
			return {code: 10001 , error: `result.ok is false`, success: false, status: result};
		}
	}catch(error){
		return {code: 10002, error: error, success: false};
	}
};

(async function topLevelGitReciever () {
	try{
		myRepos = await getMyRepositories(gitHubUserName);
	}catch(error){
		console.log('error', error);
	}

})(); // second pair of parenthesis causes function to fire immediatly at the top level

const MakeRepoElement = (repository)=>{
	return(
		<div className = 'repoItem'>
			<h2 style = {{fontFamily: 'monospace', fontWeight: 'bold', fontSize: '2vh'}}>
				{repository.name}
			</h2>
			<p> Url:  <a href = {repository.html_url} target = '_blank' rel = 'noopener noreferrer' style = {{color: `lightblue`}}> {repository.html_url}</a></p>
			<p> Date created: {new Date(repository.created_at).toLocaleDateString()} </p>
			<p> Branch: {repository.default_branch}</p>
		</div>
	);
}

const MakeResearchElement = (article)=>{
	return(
		<div className = 'researchItem'>
			<h2 style = {{fontFamily: 'monospace', fontWeight: 'bold', fontSize: '2vh'}}>
				{article.title}
			</h2>
			<p> Url:  <a href = {article.url} target = '_blank' rel = 'noopener noreferrer' style = {{color: `lightblue`}}>
							   {article.url.length > 50 
							    ? article.url.substring(0, 50) + '...'
							    : article.url
				  			}
			 					</a>
			</p>
			<p> Date created: {article.date} </p>
			<p> Authors: {
						article.authors.map((individual) => {
							<span key = {article.id} >{individual}{article.id< article.authors.length ? ',': " "}</span>
					})}
			</p>
			<p> Journal: {article.journal !== null ? article.journal: 'N/A'}</p>
			<p> DOI: {article.DOI !== null ? article.DOI: 'N/A'}</p>
		</div>
	);
}

const MakeWorkElement = (job)=>{
	return(
		<div className = 'jobItem'>
			<h2 style = {{fontFamily: 'monospace', fontWeight: 'bold', fontSize: '2vh'}}>
				{job.title}
			</h2>
			<p> company: {job.company}</p>
			<p> Type: {job.type} </p>
			<p> Start : {job.start} - End: {job.end}</p>
			<p> Responsibilities: {job.duties}</p>
		</div>
	);
}


const HandleSkills = ({skills, setSkills, setAbout, setContact, setLJourn, setAchieveAndAwards}) => {
	if(skills){
		setSkills(false);
	}else{
		setSkills(true);
		setAbout(false);
		setContact(false);
		setLJourn(false);
		setAchieveAndAwards(false);
	}
};

const HandleContact = ({contact, setContact, setSkills, setAbout, setLJourn, setAchieveAndAwards}) => {
	if(contact){
		setContact(false);
	}else{
		setContact(true);
		setSkills(false);
		setAbout(false);
		setLJourn(false);
		setAchieveAndAwards(false);
	}
};

const HandleAboutMe = ({about, setAbout, setSkills, setContact, setLJourn, setAchieveAndAwards}) => {
	if(about){
		setAbout(false);
	}else{
		setAbout(true);
		setSkills(false);
		setContact(false);
		setLJourn(false);
		setAchieveAndAwards(false);
	}
};

const HandleLJourn = ({lJourn, setLJourn, setAbout, setSkills, setContact, setAchieveAndAwards}) =>{
	if(lJourn){
		setLJourn(false);
	}else{
		setLJourn(true);
		setAbout(false);
		setSkills(false);
		setContact(false);
		setAchieveAndAwards(false);
	}
}

const HandleAchieveAndAwards = ({achieveAndAwards, setAchieveAndAwards, setAbout, setSkills, setContact, setLJourn}) => {
	if(achieveAndAwards){
		setAchieveAndAwards(false);
	}else{
		setAchieveAndAwards(true);
		setLJourn(false);
		setAbout(false);
		setSkills(false);
		setContact(false);
	}
}

export function MakeHeader({skills, setSkills, contact, setContact, about, setAbout, lJourn , setLJourn, achieveAndAwards, setAchieveAndAwards}){
	return (
		<div className = 'header'> 
			<div className = 'buttonContainer'>
				<div className = 'headerButton'> <p className = 'headPtag' onClick = {() => HandleSkills({skills, setSkills, setAbout, setContact, setLJourn, setAchieveAndAwards})}> Skills</p> </div>
				<div className = 'headerButton'> <p className = 'headPtag' onClick  = {() => HandleLJourn({lJourn, setLJourn, setAbout, setSkills, setContact, setAchieveAndAwards})}> Learning Journey</p></div>
				<div className = 'headerButton'> <p className = 'headPtag' onClick = {() => HandleAchieveAndAwards({achieveAndAwards, setAchieveAndAwards, setAbout, setSkills, setContact, setLJourn})} >  Achievements and Awards </p> </div>
				<div className = 'headerButton'> <p className = 'headPtag' onClick = {()=> HandleAboutMe({about, setAbout, setSkills, setContact, setLJourn, setAchieveAndAwards})} > About Me</p></div>
				<div className = 'headerButton'> <p className = 'headPtag' onClick = {() => HandleContact({contact, setContact, setSkills, setAbout, setLJourn, setAchieveAndAwards})}> Contact </p></div>
			</div>
		</div>
	);

}

export function MakeFooter(){
	return (
		<div className = 'footer'> 
		</div>
	);
}

export function MakeAboutMeTab({skills, contact, about, lJourn, achieveAndAwards}){
	if(skills){
		return(
			<div className = 'mainContainer'>
				<div className = 'imgContainer'>
					<img src = {profPhoto} className = 'pfPhoto' alt = "profile photo" />
				</div>
				<div className = 'aboutMetext'>
					Developer Skills
				</div>

				<div className = 'AboutMetextContent'>
				<div className = 'aboutMePtag' style = {{margin: '0'}}>
					<ul style = {{textAlign: `center`, fontSize: '1.8vh', position: 'relative', top: '10%'}}> 
						<p> Python </p>
						<p> React </p>
						<p> HTML </p>
						<p> CSS </p>
						<p> Javascript </p>
						<p> Node.js </p>
						<p> MySQL </p>
						<p> latex </p>
					</ul>
				</div>
				</div>
			</div>
		);
	}else if(contact){
				return(
			<div className = 'mainContainer'>
				<div className = 'imgContainer'>
					<img src = {profPhoto} className = 'pfPhoto' alt = "profile photo" />
				</div>
				<div className = 'aboutMetext'>
					Contact
				</div>

				<div className = 'AboutMetextContent'>
				<div className = 'aboutMePtag' style = {{margin: '0'}}>
					<ul style = {{textAlign: `center`, fontSize: '1.8vh', position: 'relative', top: '10%'}}> 
						<p> <a href = 'https://www.linkedin.com/in/roy-burson-047199343/' target = '_blank' rel = 'noopener noreferrer' style = {{color: 'white'}}> Linkedin </a></p>
						<p> <a href = 'mailto: Burson618@gmail.com' target = '_blank' rel = 'noopener noreferrer' style = {{color: 'white'}} > Email </a></p>
						<p> <a href = 'https://www.upwork.com/freelancers/~013a2d8e758f218f85' target = '_blank' rel = 'noopener noreferrer' style = {{color: 'white'}}> Upwork </a> </p>
						<p> <a href = 'https://x.com/burson_research' target = '_blank' rel = 'noopener noreferrer' style = {{color: 'white'}}> X </a></p>
						<p> <a href = 'https://www.instagram.com/bursonskullz2024/' target = '_blank' rel = 'noopener noreferrer' style = {{color: 'white'}}> Instagram </a></p>
						<p> <a href = 'https://github.com/bursonskullz' target = '_blank' rel = 'noopener noreferrer' style = {{color: 'white'}}> GitHub </a></p>
					</ul>
				</div>
				</div>
			</div>
		);
	}else if(lJourn){
				return(
			<div className = 'mainContainer'>
				<div className = 'imgContainer'>
					<img src = {profPhoto} className = 'pfPhoto' alt = "profile photo" />
				</div>
				<div className = 'aboutMetext'>
					Learning Journey
				</div>

				<div className = 'AboutMetextContent'>
				<div className = 'aboutMePtag' style = {{margin: '0'}}>
					<ul style = {{textAlign: `center`, fontSize: '1.8vh', position: 'relative', top: '10%'}}> 
						<p> Data Analysis Techniques </p>
						<p> Algorithms & Data Structures </p>
						<p> Machine Learning, Deep Learning, AI </p>
						<p> Angular, PHP, Django, Go, Rust</p>
						<p> Statistics, time series forcast, optimization</p>
					</ul>
				</div>
				</div>
			</div>
		);
	}else if(achieveAndAwards){
				return(
			<div className = 'mainContainer'>
				<div className = 'imgContainer'>
					<img src = {profPhoto} className = 'pfPhoto' alt = "profile photo" />
				</div>
				<div className = 'aboutMetext'>
					Learning Journey
				</div>

				<div className = 'AboutMetextContent'>
				<div className = 'aboutMePtag' style = {{margin: '0'}}>
					<ul style = {{textAlign: `center`, fontSize: '1.8vh', position: 'relative', top: '10%'}}> 
						<p> California State Senate Award </p>
						<p> CSF lifetime membership </p>
						<p> 1st place Beurial Memorial Wrestling Tournament</p>
						<p> Diploma EastSide High School (EHS) 2014 </p>
						<p> B.A. Mathematics California State University Northridge (CSUN) 2020 </p>
						<p> Three accepted articles to academic Journals</p>
					</ul>
				</div>
				</div>
			</div>
		);
	}else{
		// handles default case aboutMe section do not need to check it 
		return(
			<div className = 'mainContainer'>
				<div className = 'imgContainer'>
					<img src = {profPhoto} className = 'pfPhoto' alt = "profile photo" />
				</div>
				<div className = 'aboutMetext'>
					About Me
				</div>

				<div className = 'AboutMetextContent'>
				<p className = 'aboutMePtag'>
					I am a dedicated mathematician and researcher transitioning into data science, 
					machine learning, and generative AI, with a passion for tackling unsolved problems. 
					My research spans diverse mathematical challenges, resulting in eleven articles produced 
					without external funding—a testament to my initiative and commitment to advancing knowledge.
					I thrive on exploring the unknown, applying creative problem-solving to develop novel approaches
					and communicate complex ideas effectively. My work emphasizes that true scientific impact 
					lies not in accumulating knowledge but in innovatively applying it to address open questions.
				</p>
				</div>
			</div>
		);
	}
}

function HandleGitHubClick({setGithub, setMainPage, setResearch,setWork, setArt}){
	setGithub(true);
	setMainPage(false);
	setResearch(false);
	setWork(false);
	setArt(false);
}

function GoHome({setGithub, setMainPage, setResearch, setWork, setArt}){
	setGithub(false);
	setResearch(false);
	setMainPage(true);
	setWork(false);
	setArt(false);
}

function HandleResearchClick({setGithub, setMainPage, setResearch, setWork, setArt}){
	setGithub(false);
	setMainPage(false);
	setResearch(true);
	setWork(false);
	setArt(false);
}

function HandleWorkHistoryClick({setGithub, setMainPage, setResearch, setWork, setArt}){
	console.log('set work history');
	setGithub(false);
	setMainPage(false);
	setResearch(false);
	setWork(true);
	setArt(false);
}

function HandleArtworkClick({setGithub, setMainPage, setResearch, setWork, setArt}){
	console.log('set work history');
	setGithub(false);
	setMainPage(false);
	setResearch(false);
	setWork(false);
	setArt(true);
}

function MakeInfoContainer({mainPage, setMainPage, gitHub, setGithub, art, setArt, work, setWork, research, setResearch}){
	if(mainPage && !research && !gitHub && !work && !art){
		return(
			<div className = "infoContainer">
				<div className = 'infoText'>
					Information
				</div>
				<div className = 'gridFrame'>
					{/*grid will go here if isOnMainPage == true*/}
					<div className =  'frameItem'>
						<p className = 'gitPtag' id = '1'> GitHub <br/> Repositories</p>
						<div className = 'itemContainer' id = 'gridItem1' onClick = {() => HandleGitHubClick({setGithub, setMainPage,  setResearch, setWork, setArt})}>
							<img src = {gitHubPhoto} className = 'gitPhoto' alt = "git photo" />
						</div>

					</div>
					<div className =  'frameItem' >
						<p className = 'gitPtag' id = '1'> Art <br/> Work</p>
						<div className = 'itemContainer' id = 'gridItem2' onClick = {() => HandleArtworkClick({setGithub, setMainPage, setResearch, setWork, setArt})}>
							<img src = {artPhoto} className = 'gitPhoto' alt = "git photo" />
						</div>
					</div>
					<div className =  'frameItem'>
						<p className = 'gitPtag' id = '1'> Research <br/> Articles</p>
						<div className = 'itemContainer' id = 'gridItem3' onClick = {() => HandleResearchClick({setGithub, setMainPage, setResearch, setWork, setArt})}>
							<img src = {researchPhoto} className = 'gitPhoto' alt = "git photo" />
						</div>
					</div>
					<div className =  'frameItem'>
							<p className = 'gitPtag' id = '1'> Work<br/> history</p>
						<div className = 'itemContainer' id = 'gridItem4' onClick = {() => HandleWorkHistoryClick({setGithub, setMainPage, setResearch, setWork, setArt})}>
							<img src = {workPhoto} className = 'gitPhoto' alt = "git photo" />
						</div>
					</div>
				</div>
			</div>
		);
	}else if(gitHub && myRepos.length> 0 && !research && !mainPage && !work && !art){
		return (
		  <div className="infoContainer">
		    <div className="infoText">
		    <div className = "infoBackButton" onClick = {()=> GoHome({setGithub, setMainPage, setResearch, setWork, setArt})}> </div>
		    		GitHub Repositories
		    </div>
		    <div className="clickedFrame">
		    	{myRepos.map(repository => MakeRepoElement(repository))}
		    </div>
		    
		  </div>
	  );
	}else if(gitHub && myRepos.length === 0 && !research && !mainPage && !work && !art){
		return(
		<div className="infoContainer">
	    <div className="infoText">
	    <div className = "infoBackButton" onClick = {()=> GoHome({setGithub, setMainPage, setResearch, setWork, setArt})}> </div>
	    		GitHub Repositories
	    </div>
		   <div className="clickedFrame" style = {{display: 'flex', color: 'white', justifyContent: 'center', textAlign: 'center'}}>
	    	<p>There was an error gathering the repositories. Please try again. </p>
	    </div>
	  </div>
	  );
	}else if(research && !gitHub && !mainPage && !work && !art){
		return(
			<div className="infoContainer">
		    <div className="infoText">
		    <div className = "infoBackButton" onClick = {()=> GoHome({setGithub, setMainPage, setResearch, setWork, setArt})}> </div>
		    		Research Articles
		    </div>
			   <div className="researchFrame" >
		    	{myPubs.map(paper => MakeResearchElement(paper))}
		    </div>
		  </div>
	  );
	}else if(work && !research && !gitHub && !mainPage && !art){
		return(
			<div className="infoContainer">
		    <div className="infoText">
		    <div className = "infoBackButton" onClick = {()=> GoHome({setGithub, setMainPage, setResearch, setWork, setArt})}> </div>
		    		Work history
		    </div>
			   <div className="jobHistoryFrame" >
		    	{workHistory.map(job => MakeWorkElement(job))}
		    </div>
		  </div>
	  );
	}else if(art && !work && !research && !gitHub && !mainPage){
		return(
			<div className="infoContainer">
		    <div className="infoText">
		    <div className = "infoBackButton" onClick = {()=> GoHome({setGithub, setMainPage, setResearch, setWork, setArt})}> </div>
		    		<p style = {{margin:'0', height: '80%', fontSize: '14px'}}>
		    		Non-fungible tokens <br/> Minted on &nbsp; 
			    		<a href = "https://opensea.io/collection/burson-skullz-v2" target = '_blank' rel = 'noopener noreferrer' style ={{color: 'white'}}>
			    			  Opensea
			    		</a> 
		    		</p>
		    </div>
			   <div className="artWorkFrame" >
		    	{artWork.map((nft, index) => MakeArtElement(nft, index))}
		    </div>
		  </div>
	  );
	}else{
		console.log('Throw a react error here');
	}
}

export function MakeInformationPage({mainPage, setMainPage, gitHub, setGithub, art, setArt, work, setWork, research, setResearch}){
	return (
		<MakeInfoContainer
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
	);
}

