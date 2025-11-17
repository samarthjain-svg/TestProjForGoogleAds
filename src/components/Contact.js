import React, { useState } from "react";

const Contact = () => {
  var [count, setcount] = useState(0);
  return (
    <div>
      Contact
      <h3>{count}</h3>
      {/* <button onClick={() => setcount((prev) => prev + 1)}>Increment</button>
      <button onClick={() => setcount((prev) => prev - 1)}>Decrement</button> */}
      <button onClick={() => setcount(count + 1)}>Increment</button>
      <button onClick={() => setcount(count - 1)}>Decrement</button>
    </div>
  );
};

export default Contact;
