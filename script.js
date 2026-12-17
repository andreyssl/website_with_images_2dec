const images = [
  {
    src: "images/1.jpg",
    title: "Mountain Sunrise",
    alt: "Mountain valley at sunrise",
    tag: "Mountains",
  },

  {
    src: "images/2.jpg",
    title: "Hidden Lake",
    alt: "Lake between mountain peaks",
    tag: "Nature",
  },

  {
    src: "images/3.jpg",
    title: "Purple Sunset",
    alt: "Purple sunset over the sea",
    tag: "Ocean",
  },

  {
    src: "images/4.jpg",
    title: "Golden Peaks",
    alt: "Mountain peaks after a storm",
    tag: "Mountains",
  },

  {
    src: "images/5.jpg",
    title: "Rocky Coast",
    alt: "Rocky beach at sunset",
    tag: "Ocean",
  },

  {
    src: "images/6.jpg",
    title: "City at Night",
    alt: "City skyline and bridge at night",
    tag: "Architecture",
  },
];

const imageContainer = document.querySelector(".all_images");

images.forEach(function (image) {
  imageContainer.innerHTML += `
    <article class="card">
      <img src="${image.src}" alt="${image.alt}">
      </a>
      <h3>${image.title}</h3>
      <span>${image.tag}</span>
    </article>
  `;
});

const firstArt = document.querySelector("article");

document.querySelectorAll("article").forEach((article) => {
  article.addEventListener("click", (event) => {
    console.log(event.target);
  });
});

const collectionOfImages = document.querySelectorAll("article");
const modal = document.querySelector(".modal");
const modalImage = modal.querySelector(".modal-container img");

collectionOfImages.forEach((element) => {
  element.addEventListener("click", () => {
    const selectedImage = element.querySelector("img");

    modalImage.src = selectedImage.src;
    modalImage.alt = selectedImage.alt;
    modal.hidden = false;
  });
});
