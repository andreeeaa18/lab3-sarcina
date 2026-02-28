import { useState } from "react";

function FirstComponent() {
  const [number, setNumber] = useState(0);

  function addNumber() {
    setNumber(number + 1);
  }
  function subtractNumber() {
    setNumber(number - 1);
  }
  return (
    <>
      <h1>{number}</h1>
      <button style={{ marginRight: "10px" }} onClick={addNumber}>
        Adauga
      </button>
      <button onClick={subtractNumber}>Scade </button>
    </>
  );
}

export default FirstComponent;
