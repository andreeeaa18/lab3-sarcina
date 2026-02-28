import { useState } from "react";
function ThirdComponent() {
  const colors = ["red", "green", "blue", "yellow"];

  const [color, setColor] = useState(colors[0]);

  function click() {
    const index = colors.findIndex((c) => c === color);
    setColor(colors[(index + 1) % colors.length]);
  }

  return (
    <>
      <div
        style={{
          marginTop: "15px",
          width: "50px",
          height: "50px",
          backgroundColor: color,
        }}
      ></div>
      <button style={{ marginTop: "5px" }} onClick={click}>
        Apasa-ma
      </button>
    </>
  );
}

export default ThirdComponent;
