import "./style.css";
import typescriptLogo from "./typescript.svg";
import viteLogo from "/vite.svg";
import { setupCounter } from "./counter.ts";

document.querySelector<HTMLDivElement>("#app")!.innerHTML = `
  <div>
    <a href="https://vite.dev" target="_blank">
      <img src="${viteLogo}" class="logo" alt="Vite logo" />
    </a>
    <a href="https://www.typescriptlang.org/" target="_blank">
      <img src="${typescriptLogo}" class="logo vanilla" alt="TypeScript logo" />
    </a>
    <h1>Vite + TypeScript</h1>
    <div class="card">
      <button id="counter" type="button"></button>
      <button id="save" type="button">Save</button>
    </div>
    <p class="read-the-docs">
      Click on the Vite and TypeScript logos to learn more
    </p>
  </div>
`;

const counterControl = setupCounter(
  document.querySelector<HTMLButtonElement>("#counter")!
);

const saveButton = document.querySelector<HTMLButtonElement>("#save")!;

saveButton.addEventListener("click", () => {
  counterControl.markAsSaved();
  alert("Changes saved!");
});

window.addEventListener("beforeunload", (event) => {
  if (counterControl.hasUnsavedChanges()) {
    event.preventDefault();
  }
});
