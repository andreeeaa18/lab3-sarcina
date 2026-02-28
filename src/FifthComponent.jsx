import { useState } from "react";

function FifthComponent() {
  const [zar, setZar] = useState(1);

  const handleRoll = () => {
    let nr = Math.floor(Math.random() * 6) + 1;
    setZar(nr);
  };
  return (
    <>
      <h3>Zar: {zar}</h3>
      <button onClick={handleRoll}>Arunca zar</button>
    </>
  );
}

export default FifthComponent;
