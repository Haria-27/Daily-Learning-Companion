import React, { useState } from "react";
import "./App.css";

const allTopics = [
  "Machine Learning",
  "Object Oriented Programming",
  "Operating Systems",
  "Web Development",
  "Cloud Computing",
  "Data Structures",
  "Algorithms",
  "Computer Networks",
  "Databases",
  "Cybersecurity",
];

function getRandomTopics(exclude = [], count = 3) {
  const filtered = allTopics.filter((t) => !exclude.includes(t));
  return filtered.slice(0, count);
}

function App() {
  const [topics, setTopics] = useState(getRandomTopics([], 3));
  const [interests, setInterests] = useState([]);

  const handleClick = (index) => {
    const selectedTopic = topics[index];

    if (!interests.includes(selectedTopic)) {
      setInterests((prevInterests) => [...prevInterests, selectedTopic]);
    }

    let exclude = [...topics, ...interests];
    const [newTopic] = getRandomTopics(exclude, 1);

    setTopics((prevTopics) =>
      prevTopics.map((t, i) => (i === index ? newTopic : t))
    );
  };
  return (
    <div className="App">
      <h1>Your Daily Learning Companion says Hi!</h1>
      <h4>What topics are you interested in?</h4>
      <div className="topic-options">
        {topics.map((topic, index) => (
          <button key={index} onClick={() => handleClick(index)}>
            {topic}
          </button>
        ))}
      </div>
    </div>
  );
}

export default App;
