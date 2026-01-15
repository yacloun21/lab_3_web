import footerData from "../../mockData/footerData.js";
import { footerTemplate } from "../templates/footerTemplate.js";

const initFooter = (node) => {
  node.insertAdjacentHTML("beforeend", footerTemplate(footerData));
};

export default initFooter;
