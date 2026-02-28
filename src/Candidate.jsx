function Candidate({ name, votes, url, addVote }) {
  return (
    <>
      <div
        style={{
          width: "200px",
          height: "150px",
          border: "1px solid black",
          padding: "10px",
          margin: "10px",
          display: "flex",
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div>
          <h3>{name}</h3>
          <h4>Votes: {votes}</h4>
          <button onClick={addVote}>Voteaza</button>
        </div>
        <img src={url} style={{ width: "100px", height: "100px" }} />
      </div>
    </>
  );
}

export default Candidate;
