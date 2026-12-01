import { useState } from "react";

export const useInput = (initialValue) => {
  const [value, setValue] = useState(initialValue);

  const handleChange = (event) => {
    const { value, type } = event.target;
    setValue(type === "number" ? Number(value) : value);
  };

  const reset = () => setValue(initialValue);

  return { value, handleChange, reset };
};
