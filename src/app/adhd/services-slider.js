export const initializeServicesSlider = () => {
  document.addEventListener("DOMContentLoaded", () => {
    const groups = document.querySelectorAll(".services-group");
    const dots = document.querySelectorAll(".nav-dot");
    const btnLeft = document.getElementById("btnLeft");
    const btnRight = document.getElementById("btnRight");

    if (!groups.length) return; // nothing to do if the markup isn't there

    let current = 0;

    const showGroup = (index) => {
      current = (index + groups.length) % groups.length;

      groups.forEach((group, i) =>
        group.classList.toggle("active", i === current),
      );
      dots.forEach((dot, i) => dot.classList.toggle("active", i === current));

      const key = groups[current].dataset.group;
      // document.querySelector(".services-info-wrap").innerHTML = ...
    };

    btnRight.addEventListener("click", () => showGroup(current + 1));
    btnLeft.addEventListener("click", () => showGroup(current - 1));
    dots.forEach((dot, i) => dot.addEventListener("click", () => showGroup(i)));

    showGroup(0);
  });
};
