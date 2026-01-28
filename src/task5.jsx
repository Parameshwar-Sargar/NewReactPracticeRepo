import { useContext, useState } from "react";
import { CountContext } from "./CountContext";

function Counter() {

  
  
  const { count, setCount } = useContext(CountContext);
  const increment = () => {
    setCount(count + 1);
  };

  return (
    <>
      <h2>Simple Counter</h2>
      <h1>{count}</h1>

      <button onClick={increment}>
        Count 
      </button>
    </>
  );
}

export default Counter;
