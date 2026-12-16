import heroImg from "../../assets/adhd-assets/hero-img.jpg";
import doc1 from "../../assets/adhd-assets/doc1.jpg";
import doc2 from "../../assets/adhd-assets/doc2.jpg";

import journeyImage from "../../assets/adhd-assets/happy-lady.jpg";
import adhdImg from "../../assets/adhd-assets/adhd-img-icon.jpg";
import badge from "../../assets/adhd-assets/badge.png";

import locationImg from "../../assets/adhd-assets/location-img.jpg";

// helper selector
const $ = (id) => document.getElementById(id);

export const renderPageAssets = () => {
  if (
    !$("heroPhoto") &&
    !$("heroBadgeWrap") &&
    !$("doctorImageLeft") &&
    !$("doctorImageRight") &&
    !$("journeyImageWrap") &&
    !$("infoCardImg") &&
    !$("ctaBadge") &&
    !$("locationImg")
  )
    return;

  $("heroPhoto").innerHTML = `<img src="${heroImg}" alt="" class="img" />`;
  $("heroBadgeWrap").innerHTML = `<img src="${badge}" alt="" class="img" />`;

  $("doctorImageLeft").innerHTML = `<img src="${doc1}" alt="" class="img" />`;
  $("doctorImageRight").innerHTML = `<img src="${doc2}" alt="" class="img" />`;

  $("journeyImageWrap").innerHTML =
    `<img src="${journeyImage}" alt="" class="img" />`;

  $("infoCardImg").innerHTML = `<img src="${adhdImg}" alt="" class="img" />`;

  $("ctaBadge").innerHTML = `<img src="${badge}" alt="" class="img" />`;
  $("locationImg").innerHTML =
    `<img src="${locationImg}" alt="" class="img" />`;
};
