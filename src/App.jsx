import React from "react";
import "./App.css";
import PostsList from "./components/PostsList";
import ProjectColumns from "./components/ProjectColumns";

function App() {
  return (
    <div className="App">
      <header className="App-header">
        <h1>TanStack Query Demo</h1>
        <p>Simple posts list with Axios and TanStack Query</p>
      </header>

      <main className="main-content">
        <div className="tab-content">
          <h2>Simple Pattern</h2>
          <p>Basic data fetching with useQuery and Axios</p>
          <PostsList />
        </div>

        <div className="tab-content">
          <h2>Redux-like Pattern</h2>
          <p>Pattern similar to your async thunk with payload</p>
          <ProjectColumns />
        </div>
      </main>

      <footer className="App-footer">
        <p>
          Open the React Query DevTools (bottom right) to see the cache in
          action!
        </p>
      </footer>
    </div>
  );
}

export default App;
