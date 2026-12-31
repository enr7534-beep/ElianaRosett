// Menu //
const openBtn = document.getElementById('menu-open');
const closeBtn = document.getElementById('menu-close');
const menu = document.getElementById('off-canvas-menu');
const backdrop = document.getElementById('backdrop');

function toggleMenu(isOpen) {
  menu.classList.toggle('is-open', isOpen);
  menu.setAttribute('aria-hidden', !isOpen);
  openBtn.setAttribute('aria-expanded', isOpen);

  if (isOpen) {
    backdrop.hidden = false;
    // Small timeout allows display:block to register before fading opacity
    requestAnimationFrame(() => backdrop.classList.add('is-visible'));
    document.body.style.overflow = 'hidden'; // Prevent background scrolling
  } else {
    backdrop.classList.remove('is-visible');
    document.body.style.overflow = '';
    setTimeout(() => { backdrop.hidden = true; }, 300); // Match CSS transition
  }
}

openBtn.addEventListener('click', () => toggleMenu(true));
closeBtn.addEventListener('click', () => toggleMenu(false));
backdrop.addEventListener('click', () => toggleMenu(false));

// Close on Escape key
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && menu.classList.contains('is-open')) {
    toggleMenu(false);
  }
});


// Portfolio dropdown //
const subBtn = document.querySelector('.submenu-toggle');
const subMenu = document.querySelector('.sub-menu');

subBtn.addEventListener('click', () => {
  subMenu.hidden = !subMenu.hidden;
  subBtn.setAttribute('aria-expanded', !subMenu.hidden);
});


// image slideshow //

function makeSlideshow(boxId, path, imgList) {
    let box = document.querySelector(boxId);
    if (!box) {
        return;
    }

    let img = box.querySelector("img");
    let counter = box.querySelector(".counter");
    let index = 0;

    function showSlide(step) {
        index = (index + step + imgList.length) % imgList.length;
        let base = path + imgList[index];
        img.src = base + "_490.jpg";
        img.srcset = base + "_980.jpg 2x";
        img.alt = imgList[index] + " fashion design";
        counter.textContent = (index + 1) + " / " + imgList.length;
    }

    box.querySelector(".prev").addEventListener("click", function () { showSlide(-1); });
    box.querySelector(".next").addEventListener("click", function () { showSlide(1); });

    showSlide(0);
}

// Sculpture //
makeSlideshow("#face-show", "../../images/sculpture/", ["face1", "face2", "face3", "face4"]);
makeSlideshow("#octopus-show", "../../images/sculpture/", ["octopus1", "octopus2", "octopus3", "octopus4", "octopus5", "octopus6"]);
makeSlideshow("#why-show", "../../images/sculpture/", ["why1", "why2", "why3"]);
makeSlideshow("#things-show", "../../images/sculpture/", ["things1", "things2", "things3", "things4", "things5"]);
makeSlideshow("#bored-show", "../../images/sculpture/", ["bored1", "bored2", "bored3", "bored4", "bored5"]);
makeSlideshow("#blank-show", "../../images/sculpture/", ["blank1", "blank2"]);
makeSlideshow("#yellow-show", "../../images/sculpture/", ["yellow1", "yellow2", "yellow3", "yellow4"]);
makeSlideshow("#pink-show", "../../images/sculpture/", ["pink1", "pink2", "pink3"]);
makeSlideshow("#green-show", "../../images/sculpture/", ["green1", "green2", "green2.1", "green3"]);
makeSlideshow("#red-show", "../../images/sculpture/", ["red1", "red2", "red3", "red4", "red5", "red6"]);


