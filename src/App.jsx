import { useState } from "react";
import FirstComponent from "./FirstComponent";
import SecondComponent from "./SecondComponent";
import ThirdComponent from "./ThirdComponent";
import FourthComponent from "./FourthComponent";
import FifthComponent from "./FifthComponent";
import Televizor from "./Televizor";
import Products from "./Products";
import Votes from "./Votes";
import Menu from "./Menu";
import Activities from "./Activities";

function App() {
  return (
    <>
      <FirstComponent />
      <hr></hr>
      <SecondComponent />
      <hr></hr>
      <ThirdComponent />
      <hr></hr>
      <FourthComponent />
      <hr></hr>
      <FifthComponent />
      <hr></hr>
      <Televizor />
      <hr></hr>
      <Products />
      <hr></hr>
      <Votes />
      <hr></hr>
      <Menu />
      <hr></hr>
      <Activities />
    </>
  );
}

export default App;
