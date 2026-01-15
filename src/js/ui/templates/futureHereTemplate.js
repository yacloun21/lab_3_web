export const rightContainerTemplate = ({ title, description }) => {
  const template = `
    <div class="right__container">
      <h3 class="container__header lined_header">
          ${title}
      </h3>
      <p class="container__content">
          ${description}
      </p>
    </div>
`;

  return template;
};

export const futureHereTemplate = ({ left, items }) => {
  const rightContainerTpl = items
    .map((item) => rightContainerTemplate(item))
    .join("");

  const parentTemplate = `
    <div class="future_here__left">
        <h2 class="left__header">${left.header}</h2>
        <a href="${left.cta.href}" class="left__cta">${left.cta.title}</a>
    </div>
    <div class="future_here__right">
`;

  const resultTemplate = parentTemplate + rightContainerTpl + `</div>`;

  return resultTemplate;
};
