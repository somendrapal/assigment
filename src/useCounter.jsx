import React, { useState } from "react";

const useCounter = () => {
  const [count, setCount] = useState(0);
  const increment = () => {
    setCount((coutn) => coutn + 1);
  };
  const decerement = () => {
    setCount((minus) => minus - 1);
  };
  const reset = () => {
    setCount(0);
  };
  return { count, increment, decerement, reset };
};

export default useCounter;
