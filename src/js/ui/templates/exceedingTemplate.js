export const exceedingTemplate = ({
  image,
  ctaTop,
  header,
  description,
  ctaBottom,
}) => {
  return `
    <div class="exceeding_expectations__content">
      <div class="exceeding_expectations__left">
        <img src="${image.src}" alt="${image.alt}" />
      </div>
      <div class="exceeding_expectations__right">
        <a href="${ctaTop.href}" class="exceeding__cta_link1">${ctaTop.title}</a>
        <h2 class="exceeding__header">${header}</h2>
        <p class="exceeding__description">${description}</p>
        <a href="${ctaBottom.href}" class="exceeding__cta_link2">${ctaBottom.title}</a>
      </div>
    </div>
  `;
};
