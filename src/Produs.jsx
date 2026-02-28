function Produs({ name, price, url, addToCart }) {
  return (
    <>
      <div
        style={{
          border: "1px solid black",
          margin: 10,
          padding: 10,
          borderRadius: 10,
          display: "flex",
          flexDirection: "column",
        }}
      >
        <h4>{name}</h4>
        <h3>{price} lei/kg</h3>
        <img src={url} style={{ width: 100, height: 100, marginBottom: 10 }} />
        <button onClick={addToCart} style={{ alignSelf: "flex-start" }}>
          Adauga
        </button>
      </div>
    </>
  );
}

export default Produs;
