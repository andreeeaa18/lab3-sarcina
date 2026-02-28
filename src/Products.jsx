import { useState } from "react";
import Produs from "./Produs";

function Products() {
  const [cart, setCart] = useState([]);

  function addToCart() {
    setCart([...cart, 1]);
  }
  const styles = {
    display: "flex",
    flexDirection: "row",
  };
  return (
    <>
      <h3 style={{ margin: "5px" }}>Ai {cart.length} produse in cos</h3>
      <Produs
        name="Mere"
        price={22}
        url="https://www.stemilt.com/wp-content/uploads/2019/01/BKS5305.jpg"
        addToCart={addToCart}
        styles={styles}
      />
      <Produs
        name="Banane"
        price={30}
        url="https://static4.libertatea.ro/wp-content/uploads/2021/03/banane.jpg"
        addToCart={addToCart}
        styles={styles}
      />
      <Produs
        name="Capsune"
        price={65}
        url="https://snaped.fns.usda.gov/sites/default/files/styles/crop_ratio_7_5/public/seasonal-produce/2018-05/strawberries.jpg.webp?itok=B4LFd4vV"
        addToCart={addToCart}
        styles={styles}
      />
    </>
  );
}

export default Products;
