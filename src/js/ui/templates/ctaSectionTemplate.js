export const ctaSectionTemplate = ({ badge, title, button }) => {
  return `
    <div class="cta_container">
      <div class="cta_content">
        <div class="cta_text">
          <p class="cta_badge">${badge}</p>
          <h2 class="cta_title">${title}</h2>
        </div>
        <div class="cta_button_container">
          <button class="cta_button">${button.title}</button>
        </div>
      </div>
    </div>
  `;
};
