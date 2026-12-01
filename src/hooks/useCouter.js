import { useState } from "react";

export const useCounter = (initailValue = 0) => {
  const [count, setCount] = useState(initailValue);

  const increment = () => {
    setCount(count + 1);
  };
  const decrement = () => {
    setCount(count - 1);
  };
  const reset = () => {
    setCount(0);
  };

  return [count, increment, decrement, reset];
};
