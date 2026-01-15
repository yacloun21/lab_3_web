export const createFooterLinkTemplate = ({ title, href }) => {
  return `<a href="${href}">${title}</a>`;
};

export const createFooterGroupTemplate = ({ title, links }) => {
  const linksTpl = links.map(createFooterLinkTemplate).join("");

  return `
    <div class="link_group">
      <h4>${title}</h4>
      ${linksTpl}
    </div>
  `;
};

export const footerTemplate = ({ logo, address, rights, groups, bottom }) => {
  const groupsTpl = groups.map(createFooterGroupTemplate).join("");

  return `
    <div class="footer_content">
      <div class="footer_logo">
        <h3 class="footer_title">
          <img class="link__name" src="${logo.src}" alt="${logo.alt}" />
        </h3>
        <p class="footer_address">${address}</p>
        <p class="footer_addresss">${rights}</p>
      </div>
      <div class="footer_links">
        ${groupsTpl}
      </div>
    </div>
    <div class="footer_bottom">
      <p>${bottom}</p>
    </div>
  `;
};
