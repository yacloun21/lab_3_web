import ctaSectionData from "../../mockData/ctaSectionData.js";
import { ctaSectionTemplate } from "../templates/ctaSectionTemplate.js";

const initCtaSection = (node) => {
  node.insertAdjacentHTML("beforeend", ctaSectionTemplate(ctaSectionData));
};

export default initCtaSection;
