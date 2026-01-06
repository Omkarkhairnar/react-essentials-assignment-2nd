import { useState } from "react";
import profileImg from "../images/headphone.jpeg";
import profileImg2 from "../images/laptop.jpeg";
import Skills from "./Skills";

function PortfolioCard() {

  const mySkills = ["HTML", "CSS", "JavaScript", "React"];

  // ✅ state MUST be inside component
  const [darkMode, setDarkMode] = useState(false);
  const [currentImg, setCurrentImg] = useState(profileImg);
  const [likes, setLikes] = useState(0);


  return (
    <div className={darkMode ? "card dark" : "card"}>
      <img src={currentImg} alt="Profile" className="profile-img" />

     
      <h4>React Developer</h4>

      <p>
        I am a passionate React learner who loves building simple and interactive
        web applications.
      </p>

      <Skills skills={mySkills} />

      <button onClick={() => setDarkMode(!darkMode)}>
        Toggle Theme
      </button>

      <button
        onClick={() =>
          setCurrentImg(currentImg === profileImg ? profileImg2 : profileImg)
        }
      >
        Change Photo
      </button>

      <button onClick={() => alert("Thanks for visiting my portfolio!")}>
        Show Alert
      </button>
      <p>❤️ Likes: {likes}</p>

<button onClick={() => setLikes(likes + 1)}>
  Like Profile
</button>

    </div>
  );
}

export default PortfolioCard;
