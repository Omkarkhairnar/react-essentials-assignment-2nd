import { useState } from "react";
import Skills from "./Skills";

function PortfolioCard() {
  const photos = [
    "https://i.pravatar.cc/150?img=12",
    "https://i.pravatar.cc/150?img=32",
    "https://i.pravatar.cc/150?img=45",
  ];

  const [dark, setDark] = useState(false);
  const [likes, setLikes] = useState(128);
  const [photoIndex, setPhotoIndex] = useState(0);

  return (
    <div className={dark ? "card dark" : "card"}>
      <img src={photos[photoIndex]} alt="profile" />
      <h3>TuteDude</h3>
      <p>Product Designer & Frontend Engineer</p>

      <p>
        I design and build calm, focused product experiences for fast-moving
        teams.
      </p>

      <Skills
        skills={[
          "Design Systems",
          "React",
          "TypeScript",
          "Figma",
          "Accessibility",
        ]}
      />

      <div className="buttons">
        <button onClick={() => setDark(!dark)}>Toggle Theme</button>
        <button
          onClick={() =>
            setPhotoIndex((photoIndex + 1) % photos.length)
          }
        >
          Change Photo
        </button>
        <button onClick={() => alert("Thanks for visiting!")}>
          Show Alert
        </button>
      </div>

      <button className="like" onClick={() => setLikes(likes + 1)}>
        ❤️ {likes}
      </button>
    </div>
  );
}

export default PortfolioCard;
