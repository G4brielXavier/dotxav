
import ProfileCard from "./components/ProfileCard"
import ProfileInfo from "./components/ProfileInfo"
import SocialMediaContainer from "./components/SocialMediaContainer"
import ProjectBox from "./components/ProjectBox"

import GITHUB_ICON from './assets/images/github.svg'
import INSTAGRAM_ICON from './assets/images/instagram.svg'
import LINKEDIN_ICON from './assets/images/linkedin.svg'

import Projects from './data/Projects.json'


export default function App() {
  
  const socialMedias = [
    { icon: GITHUB_ICON, url: "https://github.com/G4brielXavier" },
    { icon: INSTAGRAM_ICON, url: "https://www.instagram.com/dotxavierket/" },
    { icon: LINKEDIN_ICON, url: "https://www.linkedin.com/in/gabriel-xavier-5b64153b0/" }
  ]

  return (
    
    <div className="app_global">

      <div className="column">
        <ProfileCard />
        <ProfileInfo />
        <div className="social_media_container">
          {socialMedias.map((item, idx) => (
            <SocialMediaContainer icon={item.icon} url={item.url} key={idx} />
          ))}
        </div>
      </div>

      <div className="column">
        <header>
          <h2 id="title">My Projects</h2>
          <p id="qty_project">{Projects.length} projects</p>
        </header>
        <div className="list_projects">
          {Projects.map((proj, idx) => (
            <ProjectBox project={proj} key={idx} />
          ))}
        </div>
      </div>

      <div className="column">
        10
      </div>

    </div>

  )
}