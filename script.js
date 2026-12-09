document.querySelector("h1").textContent = "Beatiful pictures";
document.querySelector("h2").textContent = "...";
document.querySelector("p").textContent = "Thank you for visiting my website";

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
    src: "images/3.jpeg",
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

document.querySelector(".all_images").innerHTML = `
    <article class="card">
        <a href="${images[1].src}">
            <img src="${images[1].src}" alt="${images[1].alt}">
        </a>
        <h3>${images[1].title}</h3>
        <span>${images[1].tag}</span>
    </article>
`;
