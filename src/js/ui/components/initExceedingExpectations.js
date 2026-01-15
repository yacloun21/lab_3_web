import exceedingData from "../../mockData/exceedingData.js";
import { exceedingTemplate } from "../templates/exceedingTemplate.js";

const initExceedingExpectations = (node) => {
  node.insertAdjacentHTML("beforeend", exceedingTemplate(exceedingData));
};

export default initExceedingExpectations;
