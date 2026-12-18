import "../src/scss/global/main.scss";

import { modalPopup } from "./app/landing/site-intro";
modalPopup();

import { triggerAnimation } from "./app/landing/hero-img-animation";
triggerAnimation();
import { slider } from "./app/landing/services-info-slider";
slider();
import { aboutIntroSection } from "./app/landing/about-intro";
aboutIntroSection();
import { showPopoutModal } from "./app/navbar-popout-modal";
showPopoutModal();

// breast cancer awareness section images functions
import { displayBreastCancerAwareImgs } from "./app/landing/breast-cancer-awareness";
displayBreastCancerAwareImgs();

// display of social media posts on the landing page
import { displaySocialMediaPosts } from "./app/landing/social-display-imgs";
displaySocialMediaPosts();

import { displayIcon } from "./app/landing/health-solutions-section";
displayIcon();

import { runAlert } from "./app/alert";
import { loadNavbar } from "./app/navbar";
import { loadImgAssets } from "./app/img-assets";
import { loadFooterImgs } from "./app/footer";
import { accordionFunct } from "./app/accordion";
import { showStaffBio } from "./app/staff-bio";
import { submitForm } from "./app/form-interaction";

import { loadAnniversaryAsset } from "./app/landing/news-update-section";

import { enablePageTransition } from "./app/page-transition";
// import { submitFBackForm } from './app/feedback-form'; // not importing this function as it not being used in the project
// import { sendEventToNetFunct } from './app/event';
// sendEventToNetFunct();

import { initSwiper } from "./app/swiper";
import { loadIcons } from "./app/hero-icons";
import { loadShowCaseImages } from "./app/showcase";
import { showPhoneOnScroll } from "./app/handle-phone";
import { triggerExitIntent } from "./app/exit-intent";
import { modifyBlogPageTitle } from "./app/blog/fetch-blog";
import { renderBlogPost } from "./app/blog/render-blog-post";
import { renderBlogArticlesOnBlogPage } from "./app/blog/blog-page.articles";

// wart page functions imports
import { renderWartHeroImg } from "./app/wart/wart-script";
import { runIntersectionOb } from "./app/wart/intersection";

// facebook as events
import { sendEventData } from "./app/facebook/facebook-event";
import { sendOvarianEvent } from "./app/facebook/send-ovarian-event";
import { sendSiteIntroEvent } from "./app/facebook/site-intro-event";

import { animatePopup } from "./app/services-popup";
import { displayAwarenessImgs } from "./app/landing/breast-cancer-awareness";

// ADHD scripts
import { renderPageAssets } from "./app/adhd/adhd-assets";
import { initializeServicesSlider } from "./app/adhd/services-slider";

renderWartHeroImg();
runIntersectionOb();

// calling the functions
loadNavbar();
loadImgAssets();
loadFooterImgs();
accordionFunct();
showStaffBio();

// submitForm();
enablePageTransition();
// submitFBackForm(); // not importing this function as it not being used in the project
loadAnniversaryAsset();

document.addEventListener("DOMContentLoaded", () => {
  initSwiper();
  loadIcons();
  loadShowCaseImages();
  modifyBlogPageTitle();
});

showPhoneOnScroll();
triggerExitIntent();
renderBlogPost();
renderBlogArticlesOnBlogPage();

// invoking the Facebook Tracking frontend code, which will in turn, trigger the CAPI serverless functions code for the specific event we are trying to track
sendEventData();
// sendOvarianEvent(); turning off this event cos it is problematic for Meta due to its perceived info sensitivity
sendSiteIntroEvent();

animatePopup();

// adhd page assets function
renderPageAssets();
initializeServicesSlider();

const intializeScrollPosition = (e) => {
  const scrollPosition = 3000;

  document.addEventListener("scroll", () => {
    if (window.scrollY >= scrollPosition) {
      alert(window.scrollY);
    }
  });
};

// intializeScrollPosition();
