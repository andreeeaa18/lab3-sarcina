import { useState } from "react";

function Televizor() {
  const channels = [
    "https://i.pinimg.com/736x/1a/60/19/1a6019ccaf22700cc12fb28e43cd81fe.jpg",
    "https://i.pinimg.com/736x/5a/40/74/5a4074f9971bab17c754ba8bb1064811.jpg",
    "https://i.pinimg.com/736x/86/96/08/869608414215e76f85fce5e131233036.jpg",
    "https://i.pinimg.com/736x/c9/86/36/c986363a484ee22cecc3b5ddab89aedd.jpg",
    "https://i.pinimg.com/736x/01/a2/1c/01a21c03474439e28100f287ee8d462a.jpg",
    "https://i.pinimg.com/1200x/33/ab/18/33ab187e1c7951995a3b570393b438e5.jpg",
    "https://i.pinimg.com/1200x/f0/98/4d/f0984d9fd53024d34c6fd6bb4c67caaf.jpg",
    "https://i.pinimg.com/736x/78/0a/93/780a937fa5a9c2363aecc26ca00e3adc.jpg",
    "https://i.pinimg.com/736x/94/48/cc/9448cc1aac72fcffa7cf0406bde67c44.jpg",
    "https://i.pinimg.com/1200x/6c/4c/10/6c4c104ce4550ecc9d05323c3d41024a.jpg",
  ];
  const [canal, setCanal] = useState(channels[0]);
  const index = channels.findIndex((c) => c === canal);

  function inapoi() {
    setCanal(channels[(index - 1 + channels.length) % channels.length]);
  }

  function inainte() {
    setCanal(channels[(index + 1) % channels.length]);
  }

  return (
    <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
      <div
        style={{
          width: "200px",
          height: "250px",
          border: "2px solid black",
          padding: "10px",
        }}
      >
        <p style={{ margin: 0, textAlign: "left" }}>
          Canal: {channels.indexOf(canal) + 1}
        </p>
        <img src={canal} style={{ width: "200px", height: "220px" }} />
      </div>
      <div
        style={{
          width: "90px",
          height: "100px",
          border: "2px solid black",
          borderRadius: "10px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          gap: "10px",
        }}
      >
        <button onClick={inainte}>Urmatorul</button>
        <button onClick={inapoi}>Precedentul</button>
      </div>
    </div>
  );
}

export default Televizor;
