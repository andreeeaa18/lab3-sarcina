import { useState } from "react";
import Candidate from "./Candidate";
function Votes() {
  const [catVote, setCatVote] = useState(0);
  const [dogVote, setDogVote] = useState(0);

  return (
    <>
      <Candidate
        name="Cats"
        votes={catVote}
        url="https://media.tenor.com/9EWwYOJnM_oAAAAM/cute-cats.gif"
        addVote={() => setCatVote(catVote + 1)}
      />
      <Candidate
        name="Dogs"
        votes={dogVote}
        url="https://www.pawlovetreats.com/cdn/shop/articles/pembroke-welsh-corgi-puppy_600x.jpg?v=1628638716"
        addVote={() => setDogVote(dogVote + 1)}
      />
    </>
  );
}

export default Votes;
