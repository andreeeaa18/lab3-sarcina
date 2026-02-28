import { useState } from "react";
function SecondComponent() {
  const [text, setText] = useState(true);

  function toggle() {
    setText(!text);
  }
  return (
    <>
      <p style={{ display: text ? "flex" : "none" }}>Acesta este text</p>
      <button onClick={toggle}>{text ? "Ascunde" : "Arata"} text</button>
    </>
  );
}

export default SecondComponent;
