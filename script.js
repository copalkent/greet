const CORRECT_DATE = "12-19-2024";

const lockScreen = document.getElementById("lock-screen");
const cardWrapper = document.getElementById("card-wrapper");
const cardSection = document.getElementById("card-section");
const dateInput = document.getElementById("date-input");
const enterBtn = document.getElementById("enter-btn");
const errorMsg = document.getElementById("error-msg");

const confettiContainer = document.getElementById("confetti-container");

// Carousel elements
const cardTitle = document.getElementById("card-title");
const cardText = document.getElementById("card-text");
const cardImage = document.getElementById("card-image");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const slideIndicator = document.getElementById("slide-indicator");

// ALL text/images live here (edit this array to change pages)
const slides = [
  {
    title: "YOOOOOOOOOOOOOOOOOOOOO Its ya Birthdayyy!",
    text: "sorry di ako makapag laro ng valo hehe, was preparing this and also for our final defense but still manage to make this letter HAHAHA",
    image: "https://media.tenor.com/_hUq1BSUsiMAAAAM/cat-cute.gif",
  },
  {
    image: "https://media.tenor.com/uuc1Zh37x2IAAAAM/goma-cat-nod.gif",
    text: "I figured you like letters so nag try din gumawa HAHHAHHAHAHA, first time ko pa to HAHAHA",
  },
  {
    title: "First and foremost",
    text: "I just wanna say Happy Birthday and ....",
    image: "https://media.tenor.com/bh9MAiCpL6wAAAAm/birthday-cake.webp",
  },
  {
    title: "WELCOME SA ADULTHOOOOOOOOOOD",
    image: "https://media.tenor.com/PtYRzy_3bX0AAAAM/cat-cats.gif",
  },
  {
    text: "you are now officially an adult gurll HAHAHAAH, sad kasi inalis ka na ni lord sa teens lists",
    image: "https://media.tenor.com/qhI_SO98l6MAAAAM/screaming-cat-browthy.gif",
  },
  {
    text: "i would say thank you tho, thank you that ive met you on that day",
    image: "https://media.tenor.com/islKHV6ibh0AAAAM/kitty-cat.gif",
  },
  {
    text: "diko expect na magiging kaduo kita that time. ehh kasii naman tong si pogs HAHAHAHAH kulit",
    image:
      "https://media.tenor.com/Z2yx7u1EnLUAAAAM/gato-timido-sonfys-gato-timido.gif",
  },
  {
    text: "lapit na din anniversary natin ni aji HAHAHA",
    image:
      "https://media.tenor.com/906nGAL7Xw0AAAAm/mochi-peachcat-cute-cat.webp",
  },
  {
    text: "playing with you is fun, quite fun ngl. all the laughters,mga clip farming natin jan HAHAHAH, and the whiffs mannn",
    image: "https://media.tenor.com/OHCecCpu3KQAAAAM/meow.gif",
  },
  {
    text: "my life was filled with colors nung na meet kita. im really that introverted guy and i dont socialize that much pero ayun… biglang nagbago nung naglaro tayo. (not in a deep way or anything)",
    image: "https://media.tenor.com/Q3MoZNNLFToAAAAM/cat-cute-cat.gif",
  },
  {
    text: "i guess meeting you that day was one of those unexpected things na naging good for me. sa mga puyat natin men HAHAHAHAHAH",
    image: "https://media.tenor.com/ZBKOEgi5JfoAAAAM/cat-wave.gif",
  },
  {
    text: "and kahit chaotic minsan (*everytime) or tahimik (*always HAHAHHA), ang saya lalo nat nandun si aji HAHAAHA.",
    image: "https://media.tenor.com/E3SNnvncEE0AAAAM/dance.gif",
  },
  {
    text: "even tho kapag may nalaman ko na nalulungkot ka about something, ang naiisip ko lang is 'ilaro nalang natin yan' ,na sana kahit konti, ma-ease yung sadness mo sa games natin HAHAHA, which i hope tho",
    image: "https://media.tenor.com/t9PLz06a24wAAAAM/sad-cat.gif",
  },
  {
    text: "makes me a bit sad too kasi if playing together helps ease your sadness, soon mag-o-ojt na ako and baka hindi ko palaging ma-do yan. sana may makafill in muna habang wala ako HAHAHA.",
    image: "https://media.tenor.com/cxTH4XWKUVIAAAAM/cat.gif",
  },
  {
    text: "also… when you say things about not wanting to be here, di ko gusto yun. it scares me, and it makes me sad. maraming malulungkot if something happens to you, kasama ako dun. so please, don’t hurt yourself. even if you're sad, you matter more than you think.",
    image: "https://media.tenor.com/Qc7sPmCia6kAAAAM/cat-stare.gif",
  },
  {
    image:
      "https://media.tenor.com/m3SBhmatvbMAAAAM/seriously-seriously-cat.gif",
    text: "promise me you won’t do that, okay? i know things get heavy, but i want you to stay. so… can you promise?",
    buttons: {
      yes: "Yes",
      no: "No",
    },
  },
  {
    title: "IM SORRYY HAAHHAHHAHAH",
    image: "https://media.tenor.com/Ym6VeAcZoTcAAAAm/aaaah-cat.webp",
  },
  {
    text: "I am hoping that this day will be great, all your manifestations will come true 🎉",
    image: "https://media.tenor.com/ASn97P78H1MAAAAm/peach-cat-goma.webp",
  },
  {
    text: "Stay pretty, stay healthy, and strong. Remember, God is with you in all of your struggles :>>",
    image: "https://media.tenor.com/8oRk0EBWv1AAAAAm/bugcat-capoo.webp",
  },
  {
    title: "YUN LANG POOOOOOO, THANK YOUU",
    text: "hope you liked it",
    text: "ps: di po ako marunong gumawa ng letter sorry an agad HAHAHHA",
    image:
      "https://media.tenor.com/_kqZQY5wX2sAAAAM/orange-cat-smile-cat-smile.gif",
  },
];

// Preload GIFs so they appear faster when sliding
const preloadedImages = [];
slides.forEach((slide) => {
  if (slide.image) {
    const img = new Image();
    img.src = slide.image;
    preloadedImages.push(img);
  }
});

let currentIndex = 0;

// ========== UNLOCK LOGIC ==========
function unlockIfCorrect() {
  const value = dateInput.value.trim();
  if (value === CORRECT_DATE) {
    errorMsg.textContent = "";
    lockScreen.classList.add("fade-out");
    lockScreen.addEventListener(
      "animationend",
      () => {
        lockScreen.classList.add("hidden");
        cardWrapper.classList.remove("hidden");
        // celebration!
        startCelebration();
      },
      { once: true }
    );
  } else {
    errorMsg.textContent = "Mali yun, duo. Try ulit 🫶";
  }
}

// Click ENTER button
enterBtn.addEventListener("click", unlockIfCorrect);

// Press Enter key inside input
dateInput.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    unlockIfCorrect();
  }
});

// ========== CAROUSEL LOGIC ==========
function renderSlide(index, direction = "next") {
  const slide = slides[index];

  // remove previous animation classes
  cardSection.classList.remove("slide-next", "slide-prev");
  void cardSection.offsetWidth;
  cardSection.classList.add(direction === "next" ? "slide-next" : "slide-prev");

  // update content
  cardTitle.textContent = slide.title || "";
  cardText.textContent = slide.text || "";
  cardImage.src = slide.image || "";
  slideIndicator.textContent = `${index + 1} / ${slides.length}`;

  // footer for last slide only
  let footer = cardSection.querySelector(".slide-footer");
  if (index === slides.length - 1) {
    if (!footer) {
      footer = document.createElement("div");
      footer.className = "slide-footer";
      footer.style.marginTop = "16px";
      footer.style.fontSize = "0.9rem";
      footer.style.color = "#a05a93";
      cardSection.appendChild(footer);
    }
    footer.textContent = "- Kent";
  } else if (footer) {
    footer.remove();
  }

  // remove old buttons if any
  const oldButtons = cardSection.querySelector(".button-container");
  if (oldButtons) oldButtons.remove();

  // if slide has buttons, create them
  if (slide.buttons) {
    const btnContainer = document.createElement("div");
    btnContainer.classList.add("button-container");
    btnContainer.style.marginTop = "16px";
    btnContainer.style.display = "flex";
    btnContainer.style.justifyContent = "center";
    btnContainer.style.gap = "16px";

    // YES button
    const yesBtn = document.createElement("button");
    yesBtn.textContent = slide.buttons.yes;
    yesBtn.style.padding = "8px 16px";
    yesBtn.style.borderRadius = "999px";
    yesBtn.style.border = "none";
    yesBtn.style.cursor = "pointer";
    yesBtn.style.background = "linear-gradient(135deg, #ff71c0, #ff9ad5)";
    yesBtn.style.color = "white";
    yesBtn.style.fontWeight = "600";

    // NO button
    const noBtn = document.createElement("button");
    noBtn.textContent = slide.buttons.no;
    noBtn.style.padding = "8px 16px";
    noBtn.style.borderRadius = "999px";
    noBtn.style.border = "none";
    noBtn.style.cursor = "pointer";
    noBtn.style.background = "#ccc";
    noBtn.style.position = "relative";

    btnContainer.appendChild(yesBtn);
    btnContainer.appendChild(noBtn);
    cardSection.appendChild(btnContainer);

    yesBtn.addEventListener("click", () => {
      // One full-screen container so text + white flash are perfectly in sync
      const flash = document.createElement("div");
      flash.style.position = "fixed";
      flash.style.top = 0;
      flash.style.left = 0;
      flash.style.width = "100%";
      flash.style.height = "100%";
      flash.style.background = "white";
      flash.style.display = "flex";
      flash.style.alignItems = "center";
      flash.style.justifyContent = "center";
      flash.style.zIndex = 9999;
      flash.style.pointerEvents = "none";
      flash.style.opacity = 0;

      const flashText = document.createElement("div");
      flashText.textContent = "Good Girl";
      flashText.style.fontSize = "13rem";
      flashText.style.color = "white";
      flashText.style.fontWeight = "800";
      flashText.style.textShadow = "0 0 25px #ff71c0, 0 0 45px #ff9ad5";
      flashText.style.transform = "scale(0.4)";

      flash.appendChild(flashText);
      document.body.appendChild(flash);

      const duration = 700;
      flash.animate([{ opacity: 0 }, { opacity: 1 }, { opacity: 0 }], {
        duration,
        easing: "ease-out",
        fill: "forwards",
      });

      flashText.animate(
        [
          { transform: "scale(0.4)", opacity: 0 },
          { transform: "scale(1.1)", opacity: 1 },
          { transform: "scale(1)", opacity: 0 },
        ],
        { duration, easing: "ease-out", fill: "forwards" }
      );

      setTimeout(() => document.body.removeChild(flash), duration);
    });

    // NO hover → move away
    noBtn.addEventListener("mouseenter", () => {
      const x = (Math.random() - 0.5) * 200; // move ±100px
      const y = (Math.random() - 0.5) * 100; // move ±50px
      noBtn.style.transform = `translate(${x}px, ${y}px)`;
      noBtn.style.transition = "transform 0.2s ease";
    });
  }

  // trigger celebration again when reaching slide 18 (index 17)
  if (index === 17 && direction === "next") {
    startCelebration();
  }
}

prevBtn.addEventListener("click", () => {
  currentIndex = (currentIndex - 1 + slides.length) % slides.length;
  renderSlide(currentIndex, "prev");
});

nextBtn.addEventListener("click", () => {
  currentIndex = (currentIndex + 1) % slides.length;
  renderSlide(currentIndex, "next");
});

// Initialize first slide
renderSlide(currentIndex, "next");

// ========== CONFETTI + BALLOONS ==========
function startCelebration() {
  createConfetti(120);
  createBalloons(7);

  // Clear confetti after a while
  setTimeout(() => {
    confettiContainer.innerHTML = "";
  }, 6000);
}

function createConfetti(count) {
  const colors = ["#ff71c0", "#ff9ad5", "#ffffff", "#ffd6f2"];
  const durationMin = 3;
  const durationMax = 5;

  for (let i = 0; i < count; i++) {
    const piece = document.createElement("div");
    piece.classList.add("confetti-piece");
    const left = Math.random() * 100;
    const delay = Math.random() * 2;
    const duration = Math.random() * (durationMax - durationMin) + durationMin;

    piece.style.left = left + "vw";
    piece.style.animationDuration = duration + "s";
    piece.style.animationDelay = delay + "s";
    piece.style.backgroundColor =
      colors[Math.floor(Math.random() * colors.length)];

    confettiContainer.appendChild(piece);
  }
}

function createBalloons(count) {
  const types = ["pink", "soft-pink", ""]; // different light pinks + white/pink blend
  for (let i = 0; i < count; i++) {
    const balloon = document.createElement("div");
    balloon.classList.add("balloon");
    const type = types[Math.floor(Math.random() * types.length)];
    if (type) balloon.classList.add(type);

    const left = 5 + Math.random() * 90; // between 5vw and 95vw
    const delay = Math.random() * 2;

    balloon.style.left = left + "vw";
    balloon.style.animationDelay = delay + "s";

    confettiContainer.appendChild(balloon);
  }
}
