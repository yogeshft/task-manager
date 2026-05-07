import { useState, useEffect } from 'react';

export function filterData(data, query, option) {
  const normalizedQuery = query.trim().toLowerCase();

  let result;
  switch (option) {
    case 'todo':
      result = data.filter(
        (currentData) =>
          currentData.status === 'todo' &&
          (currentData.title.toLowerCase().includes(normalizedQuery) ||
            currentData.description.toLowerCase().includes(normalizedQuery)),
      );
      break;
    case 'in-progress':
      result = data.filter(
        (currentData) =>
          currentData.status === 'in-progress' &&
          (currentData.title.toLowerCase().includes(normalizedQuery) ||
            currentData.description.toLowerCase().includes(normalizedQuery)),
      );
      break;
    case 'done':
      result = data.filter(
        (currentData) =>
          currentData.status === 'done' &&
          (currentData.title.toLowerCase().includes(normalizedQuery) ||
            currentData.description.toLowerCase().includes(normalizedQuery)),
      );
      break;

    default:
      result = data.filter(
        (currentData) =>
          currentData.title.toLowerCase().includes(normalizedQuery) ||
          currentData.description.toLowerCase().includes(normalizedQuery),
      );
  }

  return result;
}
export function useLocalStorage(key, initialValue) {
  const [storedValue, setStoredValue] = useState(function () {
    try {
      const item = window.localStorage.getItem(key);
      return item ? JSON.parse(item) : initialValue;
    } catch (error) {
      console.error('Error reading localStorage key:', key, error);
      return initialValue;
    }
  });

  useEffect(
    function () {
      try {
        window.localStorage.setItem(key, JSON.stringify(storedValue));
      } catch (error) {
        console.error('Error setting localStorage key:', key, error);
      }
    },
    [storedValue, setStoredValue, key],
  );

  return [storedValue, setStoredValue];
}
