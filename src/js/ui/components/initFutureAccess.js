import futureAccessData from "../../mockData/futureAccessData.js";
import { futureAccessTemplate } from "../templates/futureAccessTemplate.js";

const initFutureAccess = (node) => {
  node.insertAdjacentHTML("beforeend", futureAccessTemplate(futureAccessData));
};

export default initFutureAccess;
