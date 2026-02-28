import { useState } from "react";

function FourthComponent() {
  const links = [
    "https://i.pinimg.com/1200x/75/ca/69/75ca69ec02a4d657f9aa06c133c9d656.jpg",
    "https://i.pinimg.com/474x/8a/02/7d/8a027df29ed2d4ab2377d3446014947f.jpg",
    "https://i.pinimg.com/1200x/1a/6a/31/1a6a3112e38099fa6139a08c0a3339e3.jpg",
  ];
  const [currentImg, setCurrentImg] = useState(links[0]);

  const index = links.findIndex((l) => l === currentImg);

  function forward() {
    setCurrentImg(links[(index + 1) % links.length]);
  }

  function backward() {
    setCurrentImg(links[(index - 1 + links.length) % links.length]);
  }

  return (
    <>
      <img src={currentImg} style={{ width: "200px", height: "200px" }} />
      <div>
        <button
          style={{ marginTop: "10px", marginRight: "10px" }}
          disabled={index === 0}
          onClick={backward}
        >
          Inapoi
        </button>
        <button disabled={index === links.length - 1} onClick={forward}>
          Inainte
        </button>
      </div>
    </>
  );
}

export default FourthComponent;
