import React from "react";

function App() {
  return (
    <div style={{ textAlign: "center", paddingTop: "50px" }}>
      <h1>Welcome to The DevOps React App</h1>
      <p>This app is running on Nginx!</p>

      <h2>Deployed by: <strong>Your Full Name</strong></h2>
      <p>Date: <strong>DD/MM/YYYY</strong></p>

      <hr style={{ margin: "20px 0" }} />

      <p>
        P.S. This post is part of the DevOps Zero to Hero course
        <strong> Cheers</strong>.
      </p>
      <p>
        You can start your DevOps journey here{" "}
        <a
          href="https://www.nexkro.com"
          target="_blank"
          rel="noopener noreferrer"
        >
          DevOps Zero to Hero Course
        </a>.
      </p>
      <p>
        Connect with Johnpaul on{" "}
        <a
          href="https://www.linkedin.com/in/ugwulo/"
          target="_blank"
          rel="noopener noreferrer"
        >
          LinkedIn
        </a>.
      </p>
    </div>
  );
}

export default App;

