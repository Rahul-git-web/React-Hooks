import React, { useState, useEffect } from "react";

const UseEffect = () => {
  const [resourceType, setResourceType] = useState("posts");
  const [items, setItems] = useState([]);

//   useEffect(() => {
//     fetch(`https://jsonplaceholder.typicode.com/${resourceType}`)
//       .then((response) => response.json())
//       .then((json) => setItems(json));
//   }, [resourceType]);

  useEffect(()=>{
    const FetchData = async ()=>{
        const response = await fetch(`https://jsonplaceholder.typicode.com/${resourceType}`)
        const data = await response.json();
        setItems(data)
    }
    FetchData();
  })

  return (
    <div>
      <button onClick={() => setResourceType("posts")}>Posts</button>
      <button onClick={() => setResourceType("users")}>Users</button>
      <button onClick={() => setResourceType("comments")}>Comments</button>

      <h1>{resourceType}</h1>

      <ul>
        {items.map((item) => (
          <li key={item.id}>{item.title || item.name}</li>
        ))}
      </ul>
    </div>
  );
};

export default UseEffect;
