import img from "../assets/adhd-assets/happy-lady.jpg";

const body = document.querySelector(".dom-body");

const showPopoutModal = () => {
  const div = document.createElement("div");
  div.classList.add("menu-popout-modal");

  const containerDiv = document.createElement("div");
  containerDiv.classList.add("container");
  div.appendChild(containerDiv);
  containerDiv.textContent = "Hello world";
  const closeBtnWrap = document.createElement("div");
  closeBtnWrap.classList.add("btn-wrap");

  const closeBtn = document.createElement("button");
  closeBtn.classList.add("btn", "popout-close-btn");

  // appending the closeBtn into the closeBtnWrap
  closeBtnWrap.append(closeBtn);

  closeBtn.innerHTML = `<i class="fa-solid fa-xmark"></i>`;

  document.body.appendChild(div);
  div.appendChild(closeBtnWrap);

  const addTextTemplate = () => {
    return `
			<div class="img-wrapper">
					<img src="${img}" alt="" />
			</div>

			 <svg
            preserveAspectRatio="none"
            overflow="visible"
            style="display: block"
            width="376"
            height="376"
            viewBox="0 0 376 376"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            class="svg-ring"
          >
            <path
              id="border-strip-gradient"
              d="M376 188C376 291.83 291.83 376 188 376C84.1705 376 0 291.83 0 188C0 84.1705 84.1705 0 188 0C291.83 0 376 84.1705 376 188ZM6.71495 188C6.71495 288.121 87.879 369.285 188 369.285C288.121 369.285 369.285 288.121 369.285 188C369.285 87.879 288.121 6.71495 188 6.71495C87.879 6.71495 6.71495 87.879 6.71495 188Z"
              fill="url(#paint0_linear_0_62)"
              fill-opacity="0.44"
            />
            <defs>
              <linearGradient
                id="paint0_linear_0_62"
                x1="241.416"
                y1="12.8317"
                x2="139.956"
                y2="452.095"
                gradientUnits="userSpaceOnUse"
              >
                <stop stop-color="#02A5BB" />
                <stop offset="0.165335" stop-color="#0262F2" />
                <stop offset="0.322294" stop-color="#85BB05" />
                <stop offset="0.639999" stop-color="#F4EE0C" />
                <stop offset="1" stop-color="#F70304" />
              </linearGradient>
            </defs>
          </svg>

			<div class="text-area">
				<h3 class="info-heading will-animate">
					Understanding <br/> ADHD Starts Here
				</h3>

				<p class="text">
					Understanding ADHD is the first step towards recognising the signs and finding the right support.
				</p>

				<div class="button-wrap">
					<!-- <button class="btn" id="oca-learn-more-btn">Learn more</button> -->
					<a class="btn" href="/adhd">Learn more</a>

					<!-- <a href="https://workout.ovariancancer.net.au/d-tocumwal?utm_medium=email&utm_source=raisely&utm_content=%5Bfinal%5D%20Fundraiser%20Welcome&utm_term=7a6b0972-dc35-4cc0-b893-462182e5fcbb" target="_blank" class="btn ovarian-btn">Support and Donate</a> -->
				</div>

			</div>
		`;
  };

  let currentIdx = 0;

  document.addEventListener("click", (event) => {
    if (event.target.closest(".pop-menu-btn")) {
      // alert('Pop out menu button clicked');

      setTimeout(() => {
        requestAnimationFrame(() => div.classList.add("is-open"));

        containerDiv.innerHTML = addTextTemplate();
        // const closeBtn = document.querySelector('.btn');
        const infoTexts = document.querySelectorAll(".will-animate");
        const learnMoreBtn = document.getElementById("oca-learn-more-btn");

        setTimeout(() => {
          containerDiv.classList.add("open-container");
        }, 500);

        setTimeout(() => {
          infoTexts.forEach((text, index) => {
            text.classList.remove("show-element");

            setTimeout(() => {
              text.classList.add("show-element");
            }, index * 300);
          });
        }, 1000);

        if (!closeBtn) {
          console.log("can't see the close btn");
        } else {
          setTimeout(() => {
            closeBtn.classList.add("show-btn");
          }, 2500);
        }

        document.addEventListener("click", (event) => {
          if (event.target.closest(".btn")) {
            infoTexts.forEach((text, index) => {
              text.classList.remove("show-element");
            });

            closeBtn.classList.remove("show-btn");

            setTimeout(() => {
              containerDiv.classList.remove("open-container");

              setTimeout(() => {
                div.classList.remove("is-open");
              }, 700);
            }, 300);
          }
        });

        if (!learnMoreBtn) return;

        learnMoreBtn.addEventListener("click", () => {
          // alert('Button clicked');

          window.location.href = "/#ovarian-cancer-section";
        });
      }, 0);
    }
  });
};

export { showPopoutModal };
