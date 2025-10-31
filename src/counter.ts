export function setupCounter(element: HTMLButtonElement) {
  let counter = 0;
  let hasUnsavedChanges = false;

  const setCounter = (count: number) => {
    counter = count;
    element.innerHTML = `count is ${counter}`;
  };

  element.addEventListener("click", () => {
    setCounter(counter + 1);
    hasUnsavedChanges = true;
  });

  setCounter(0);

  return {
    hasUnsavedChanges: () => hasUnsavedChanges,
    markAsSaved: () => {
      hasUnsavedChanges = false;
    },
  };
}
