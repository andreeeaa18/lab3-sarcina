import { useState } from "react";
import Task from "./Task";

function Activities() {
  const [activities, setActivities] = useState([
    "Eating popcorn",
    "Drawing a view",
    "Walking the city",
    "Taking a nap",
  ]);

  function handleClick(name) {
    setActivities(activities.filter((a) => a !== name));
  }

  return (
    <>
      <h3 style={{ margin: "5px" }}>Activities: {activities.length}</h3>
      {activities.map((activity) => (
        <Task
          key={activity}
          name={activity}
          deleteBtn={() => handleClick(activity)}
        />
      ))}
    </>
  );
}
export default Activities;
