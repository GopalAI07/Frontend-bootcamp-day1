import React, { Suspense, use } from "react";

function fetchData() {
  return fetch(
    "https://jsonplaceholder.typicode.com/posts"
  ).then((res) => res.json());
}

const postsPromise = fetchData();

function Posts() {
  const posts = use(postsPromise);

  return (
    <div>
      {posts.map((post) => (
        <p key={post.id}>
          {post.title}
        </p>
      ))}
    </div>
  );
}

function App() {
  return (
    <Suspense fallback={<h2>Loading...</h2>}>
      <Posts />
    </Suspense>
  );
}

export default App;