
import { useState, useEffect } from "react";

function useLocalStorage(key, initialValue) {

  // Load the saved value when the component first loads
  const [value, setValue] = useState(() => {

    try {
      const savedValue = localStorage.getItem(key);

      return savedValue !== null
        ? JSON.parse(savedValue)
        : initialValue;

    } catch (error) {
      console.error("Could not load localStorage:", error);
      return initialValue;
    }

  });

  // Save the value whenever it changes
  useEffect(() => {

    try {
      localStorage.setItem(key, JSON.stringify(value));

    } catch (error) {
      console.error("Could not save to localStorage:", error);
    }

  }, [key, value]);

  return [value, setValue];
}

export { useLocalStorage };
