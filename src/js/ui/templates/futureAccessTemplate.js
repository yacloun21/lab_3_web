export const futureAccessTemplate = ({ title, button }) => {
  return `
    <div class="future-access-container">
      <h2 class="future-access-title">${title}</h2>
      <div class="future-access-button-container">
        <button class="future-access-button">${button.title}</button>
      </div>
    </div>
  `;
};
