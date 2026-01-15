export const createBlogCardTemplate = (card, { isMain } = { isMain: false }) => {
  const titleClass = isMain ? "blog_title" : "blog_title_secondary";
  const cardClass = isMain ? "blog_card main_card" : "blog_card";

  return `
    <div class="${cardClass}">
      <img src="${card.img}" alt="${card.imgAlt}">
      <div class="blog_content">
        <div class="blog_date">${card.date}</div>
        <h3 class="${titleClass}">${card.title}</h3>
        <a href="${card.link.href}" class="blog_read_more">${card.link.title}</a>
      </div>
    </div>
  `;
};

export const blogTemplate = ({ header, mainCard, secondaryCards }) => {
  const mainCardTpl = createBlogCardTemplate(mainCard, { isMain: true });
  const secondaryTpl = secondaryCards
    .map((c) => createBlogCardTemplate(c))
    .join("");

  return `
    <h2 class="blog_header">${header}</h2>
    <div class="blog_container">
      <div class="blog_main">
        ${mainCardTpl}
      </div>
      <div class="blog_secondary">
        ${secondaryTpl}
      </div>
    </div>
  `;
};
