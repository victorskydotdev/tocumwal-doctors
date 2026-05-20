import anniversaryImg from '../../assets/anniversary-img.jpg';

const anniversaryImgWrap = document.querySelector('.anniversary-img-wrap');
const galleryBtn = document.querySelector('.event-gallery-btn');

// anniversary image
import anniversarySymbol from '../../assets/one-year-anniversary/one-anniversary-img.png';
import img1 from '../../assets/one-year-anniversary/img1.jpg';
import img2 from '../../assets/one-year-anniversary/img2.jpg';
import img3 from '../../assets/one-year-anniversary/img3.jpg';
import img4 from '../../assets/one-year-anniversary/img4.jpg';
import img5 from '../../assets/one-year-anniversary/img5.jpg';
import img6 from '../../assets/one-year-anniversary/img6.jpg';
import img7 from '../../assets/one-year-anniversary/img7.jpg';
import img8 from '../../assets/one-year-anniversary/img8.jpg';
import img9 from '../../assets/one-year-anniversary/img9.jpg';
import img10 from '../../assets/one-year-anniversary/img10.jpg';
import img11 from '../../assets/one-year-anniversary/img11.jpg';
import img12 from '../../assets/one-year-anniversary/img12.jpg';
import img13 from '../../assets/one-year-anniversary/img13.jpg';

// import * as images from '../../assets/one-year-anniversary';

const imageArr = [];

imageArr.push(
	img1,
	img2,
	img3,
	img4,
	img5,
	img6,
	img7,
	img8,
	img9,
	img10,
	img11,
	img12,
	img13,
);

export const loadAnniversaryAsset = () => {
	const assetTemp = (asset) => {
		return `
      <img class="img" src="${asset}" />
    `;
	};

	if (anniversaryImgWrap) {
		anniversaryImgWrap.innerHTML = assetTemp(anniversaryImg);
	}

	if (!galleryBtn) return;

	galleryBtn.addEventListener('click', () => {
		const bodyElement = document.querySelector('.dom-body');

		const galleryModal = document.createElement('div');
		galleryModal.setAttribute('class', 'gallery-modal');

		bodyElement.appendChild(galleryModal);

		const template = `
			<div class="text-heading-section">
				<div class="img-container annivers-img-wrap">
					<img src="${anniversarySymbol}" loading="lazy" alt="" />
				</div>

				<h3 class="heading-text">
						<!-- The photos below are from our concluded -->
						<strong>One Year Anniversary Celebrations</strong>
				</h3>

				<div class="metadata-wrap">
					<div class="date">
						<i class="fa-solid fa-calendar"></i>
						<span>April 9, 2026</span>
					</div>

					<div class="location">
						<i class="fa-solid fa-location-dot"></i>
						<span>55A Deniliquin St. Tocumwal</span>
					</div>
				</div>
			</div>

			<div class="gallery-container">
				${imageArr
					.map(
						(image) => `<div class="img-wrap">
						<img class="img" loading="lazy" src="${image}">
					</div>`,
					)
					.join('')}
			</div>
			
			<div class="btn-wrap">
				<button class="modal-close-btn">Close modal</button>
			</div>

			`;

		const modal = document.querySelector('.gallery-modal');

		if (!modal) {
			return;
		} else {
			galleryModal.innerHTML = template;

			const $$ = (className) => document.querySelector(className);

			if ($$('.modal-close-btn')) {
				$$('.modal-close-btn').addEventListener('click', () => {
					galleryModal.innerHTML = '';

					bodyElement.removeChild(galleryModal);
				});
			} else return;

			// const options = {
			// 	right: 100,
			// 	left: 50,
			// 	behavior: 'auto',
			// };

			// if ($$('.annivers-img-wrap')) {
			// 	galleryModal.addEventListener('scroll', () => {
			// 		galleryModal.scrollBy(options);

			// 		const scrollPosition = galleryModal.scrollTop;

			// 		if (scrollPosition >= 100) {
			// 			// console.log('Yes!');
			// 			$$('.annivers-img-wrap').classList.add('fade-away');
			// 		} else $$('.annivers-img-wrap').classList.remove('fade-away');
			// 	});
			// }
		}
	});
};
