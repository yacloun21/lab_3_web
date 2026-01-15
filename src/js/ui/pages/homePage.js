import initHeader from "./../components/initHeader.js";
import initHero from "./../components/initHero.js";
import initBrands from "./../components/initBrands.js";
import initWhatIsGpt from "./../components/initWhatIsGpt.js";
import initFutureHere from "./../components/initFutureHere.js";
import initBurger from "./../components/initBurger.js";
import initExceedingExpectations from "./../components/initExceedingExpectations.js";
import initCtaSection from "./../components/initCtaSection.js";
import initBlog from "./../components/initBlog.js";
import initFutureAccess from "./../components/initFutureAccess.js";
import initFooter from "./../components/initFooter.js";

const createHomePageTemplate = (rootNode) => {
  // формируем шаблон базовых секций для дальнейшего монтирования в них
  // соответствующих разделов
  const template = `
    <div class="page">
      <section class="section header"></section>
      <section class="section hero_section"></section>
      <section class="section brands_section"></section>
      <section class="section what_is_chatgpt_section"></section>
      <section class="section future_here"></section>
      <section class="section exceeding_expectations"></section>
      <section class="section cta_section"></section>
      <section class="section blog_section"></section>
      <section class="section future-access-section"></section>
      <footer class="section footer"></footer>
    </div>
  `;

  rootNode.insertAdjacentHTML("beforeend", template); 
};

const homePage = () => {
  // инициализация элементов страницы
  const rootNode = document.querySelector("#root");
  createHomePageTemplate(rootNode);

  const pageNode = rootNode.querySelector(".page");

  // инициализация шапки страницы с мок датой
  const headerNode = pageNode.querySelector(".header");
  initHeader(headerNode);

  // инициализация хиро раздела
  const heroNode = pageNode.querySelector(".hero_section");
  initHero(heroNode);

  // инициализация хиро раздела
  const brandsNode = pageNode.querySelector(".brands_section");
  initBrands(brandsNode);

  // инициализация хиро раздела
  const whatIsGptNode = pageNode.querySelector(".what_is_chatgpt_section");
  initWhatIsGpt(whatIsGptNode);

  // инициализация раздела "Будущее наступило" с мок датой
  const futureHereNode = pageNode.querySelector(".future_here");
  initFutureHere(futureHereNode);

  const exceedingNode = pageNode.querySelector(".exceeding_expectations");
  initExceedingExpectations(exceedingNode);

  const ctaNode = pageNode.querySelector(".cta_section");
  initCtaSection(ctaNode);

  const blogNode = pageNode.querySelector(".blog_section");
  initBlog(blogNode);

  const futureAccessNode = pageNode.querySelector(".future-access-section");
  initFutureAccess(futureAccessNode);

  const footerNode = pageNode.querySelector(".footer");
  initFooter(footerNode);

  // инициализация бургера для адаптивного меню
  initBurger(headerNode);
};

export default homePage;
