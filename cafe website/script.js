const images = [
  "images/c1.jpg",
  "images/c4.png",
  "images/c5.png"
]; // Add as many images as you want

let i = 0;
setInterval(() => {
  const slide = document.getElementById('slide');
  if (slide) {
    slide.src = images[i];
    i = (i + 1) % images.length;
  }
}, 3000); // Changes image every 3 seconds
