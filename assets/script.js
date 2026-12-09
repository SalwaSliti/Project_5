const slides = [
	{
		"image":"assets/images/slideshow/slide1.jpg",
		"tagLine":"Impressions tous formats <span>en boutique et en ligne</span>"
	},
	{
		"image":"assets/images/slideshow/slide2.jpg",
		"tagLine":"Tirages haute définition grand format<span>pour vos bureaux et events</span>"
	},
	{
		"image":"assets/images/slideshow/slide3.jpg",
		"tagLine":"Grand choix de couleurs <span>de CMJN aux pantones</span>"
	},
	{
		"image":"assets/images/slideshow/slide4.png",
		"tagLine":"Autocollants <span>avec découpe laser sur mesure</span>"
	}
]

let i = 0;

const banner = document.getElementById('banner');
const bannerImg = document.querySelector('.banner-img')
const imageBanner = document.createElement('img');
imageBanner.src = slides[0].image;
const tagLine = document.createElement('p')
tagLine.innerHTML = slides[0].tagLine

const dots = document.querySelector('.dots')

bannerImg.appendChild(imageBanner)
bannerImg.appendChild(tagLine)


const left = document.querySelector('.left');
const right = document.querySelector('.right');

//fonction qui fait correspondre le dot blanc avec l'index
function updateSelectedDot() {
  document.querySelectorAll('.dot').forEach((dot, index) => {
    if (index === i) {
      dot.classList.add('dot_selected');
    } else {
      dot.classList.remove('dot_selected');
    }
  });
}



//Création des dots
slides.forEach((_, index) => {
  const dot = document.createElement('span');
  dot.classList.add('dot');

  if (index === i) {
    dot.classList.add('dot_selected');
  } 

  dots.appendChild(dot);
});


//événement au clic
left.addEventListener('click', () => {
	 if (i > 0) {
    i--;
  } else {
    i = slides.length - 1;
  }
 	imageBanner.src = slides[i].image;
 	tagLine.innerHTML = slides[i].tagLine;
 	 updateSelectedDot()
});

right.addEventListener('click', () => {
	if (i < slides.length - 1) {
    i++;
  } else {
    i = 0;
  }
  	imageBanner.src = slides[i].image;
	tagLine.innerHTML = slides[i].tagLine;
	updateSelectedDot()
});




