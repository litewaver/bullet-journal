import { useState, useEffect } from "react";

export function useLocalStorage(key, initialValue) {
  // 1. Load the saved value once, when the component first appears
  const [value, setValue] = useState(() => {
    try {
      const saved = localStorage.getItem(key);
      return saved !== null ? JSON.parse(saved) : initialValue;
    } catch {
      return initialValue;
    }
  });

  // 2. Save again whenever the value changes
  useEffect(() => {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage can be full or blocked; the app still works, it just won't save
    }
  }, [key, value]);

  return [value, setValue];
}