import React from "react";

function Home() {
  return (
    <div>
      <h2>Welcome to the Assignment App</h2>
      <p>
        Navigate using the menu above to test Authentication and Data Fetching.
      </p>

      <hr />

      <h3>Project Details:</h3>
      <p>
        This website brings data from <strong>https://reqres.in/api</strong>. It
        hits specific API endpoints to fetch the user list and individual user
        details. The base URL is managed via{" "}
        <strong>process.env.REACT_APP_API_URL</strong> to keep the configuration
        clean.
      </p>
    </div>
  );
}

export default Home;
