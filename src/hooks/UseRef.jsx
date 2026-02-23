// import React, { useState, useEffect, useRef } from "react";

// const UseRef = () => {
//   const [name, setName] = useState("");
//   const renderCount = useRef(0);

//   useEffect(() => {
//     renderCount.current = renderCount.current + 1;
//   });

//   return (
//     <>
//       <input value={name} onChange={(e) => setName(e.target.value)} />
//       <div>My name is {name}</div>
//       <div>I rendered {renderCount.current} times</div>
//     </>
//   );
// };

// export default UseRef;

// import React, { useRef, useEffect } from "react";

// const InputFocus = () => {
//   const inputRef = useRef(null);

//   useEffect(() => {
//     inputRef.current.focus(); // Focus input on mount
//   }, []);

//   return (
//     <div>
//       <input ref={inputRef} placeholder="Type your name" />
//     </div>
//   );
// };

// export default InputFocus;

// import React, { useState, useRef, useEffect } from "react";

// const UseRef = () => {
//   const [count, setCount] = useState(0);
//   const intervalRef = useRef(null);

//   const startTimer = () => {
//     if (intervalRef.current !== null) return;
//     intervalRef.current = setInterval(() => {
//       setCount((prev) => {
//         if (prev >= 10) {
//           return 0;
//         }
//         return prev + 1;
//       });
//     }, 1000);
//   };

//   const stopTimer = () => {
//     clearInterval(intervalRef.current);
//     intervalRef.current = null;
//   };

//   useEffect(() => {
//     return () => clearInterval(intervalRef.current);
//   }, []);

//   return (
//     <div>
//       <h2>{count}</h2>
//       <button onClick={startTimer}>Start</button>
//       <button onClick={stopTimer}>Stop</button>
//     </div>
//   );
// };

// export default UseRef;

import React, { useRef } from "react";
import { useState } from "react";

const ScrollToBottom = () => {
  const bottomRef = useRef(null);
  const [messages, setMessages] = useState([]);

  const addMessage = () => {
    setMessages((prev) => [...prev, `Message ${prev.length + 1}`]);
    bottomRef.current.scrollIntoView({ behavior: "smooth" });
  };
  return (
    <div>
      {messages.map((msg, I) => (
        <p key={I}>{msg}</p>
      ))}
      <div ref={bottomRef}></div>
      <button onClick={addMessage}>Add Message</button>
    </div>
  );
};

export default ScrollToBottom;
