import { useEffect, useState } from "react";

// `clean` checks the saved value and returns null when it cannot be used.
export function useLocalStorage(key, initialValue, clean) {
  const [value, setValue] = useState(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return clean(JSON.parse(stored)) ?? initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage is unavailable (private mode, for example). The board still works until reload.
    }
  }, [key, value]);

  return [value, setValue];
}
