const stage3Droom = document.querySelector(".stage3Droom");
const tablPhone = document.querySelector(".allSideRoom > .table .phoneInTabl");
const allSideRoom = document.querySelector(".allSideRoom");
const containerMain = document.querySelector(".containerMain");
const stage3DPhone = document.querySelector(".stage3DPhone");

const phoneFront = document.querySelector(".phoneFront");

const allSideOfPhone = document.querySelector(".allSideOfPhone");

const lockScreen = document.querySelector(".lockScreen");
const clockLockScreen = document.querySelector(".lockScreen .clockLockScreen");
const fingerprintLockScreen = document.querySelector(
  ".lockScreen .lockScreenBottom .fingerprint"
);

const homePage = document.querySelector(".homePage");
const navMenuTop = document.querySelector(".navMenuTop");
const topNav = document.querySelector(".navMenuTop .topNav");
const topNavClockItem = document.querySelector(".navMenuTop .topNav .clock");
const rangeNav = document.querySelectorAll(
  ".navMenuTop .BottomNav .containerRange .rangeNav"
);
const rangeNavPercentage = document.querySelectorAll(
  ".navMenuTop .BottomNav .containerRange .rangeNav .Percentage"
);

const rotatRemoveBtn = document.querySelector(".rotatRemoveBtn");

// top nav bar in phone

let startY = 0;
let isDragging = false;
let navMenuTopStyleTop = -815;

onMouseUp = () => {
  isDragging = false;
  if (navMenuTopStyleTop <= -790) {
    navMenuTopStyleTop = -805;
    navMenuTop.style.top = navMenuTopStyleTop + "px";
    topNav.style.cursor = "auto";
  }
  document.removeEventListener("mouseup", onMouseUp);
};

navMenuTop.addEventListener("mousedown", (e) => {
  startY = e.pageY;
  isDragging = true;
  document.addEventListener("mouseup", onMouseUp);
  topNav.style.cursor = "grabbing";
});

navMenuTop.addEventListener("mouseleave", () => {
  isDragging = false;
});
navMenuTop.addEventListener("mouseenter", () => {
  topNav.style.cursor = "grab";
});

navMenuTop.addEventListener("mousemove", (e) => {
  let movePageY = e.pageY;
  if (isDragging == true) {
    if (movePageY > startY && navMenuTopStyleTop < 0) {
      navMenuTopStyleTop += 5;
      navMenuTop.style.top = navMenuTopStyleTop + "px";

      if (navMenuTopStyleTop > -790) {
        navMenuTopStyleTop = 0;
        navMenuTop.style.top = navMenuTopStyleTop + "px";
        navMenuTop.classList.add("active");
      }
    } else if (movePageY < startY) {
      navMenuTopStyleTop += -5;
      navMenuTop.style.top = navMenuTopStyleTop + "px";
      if (navMenuTopStyleTop < -50) {
        navMenuTopStyleTop = -805;
        navMenuTop.style.top = navMenuTopStyleTop + "px";
        navMenuTop.classList.remove("active");
      }
    }
  }
});

// nav range settings


// display change

DisplayElemnt = (elemtName, display) => {
  elemtName.style.display = display;
};

// lock screen clock time

padZero = (num) => {
  return (num = num < 10 ? "0" + num : num);
};

setInterval(() => {
  const date = new Date();
  hours = padZero(date.getHours());
  minutes = padZero(date.getMinutes());
  seconds = padZero(date.getSeconds());

  clockLockScreen.innerHTML = `${hours}:${minutes}`;
  topNavClockItem.innerHTML = `${hours}:${minutes}`;

  if (clockClickActive == true) {
    clockLockScreen.innerHTML = `${hours}:${minutes}:${seconds}`;
  }
}, 1);

var clockClickActive = false;

clockLockScreen.addEventListener("click", () => {
  if (clockClickActive == false) {
    clockLockScreen.classList.add("active");
    clockClickActive = true;
  } else {
    clockLockScreen.classList.remove("active");
    clockClickActive = false;
  }
});

// fingerprint funcion

fingerprintLockScreen.addEventListener("click", () => {
  fingerprintLockScreen.classList.add("onclick");
  setTimeout(() => {
    DisplayElemnt(lockScreen, "none");
    DisplayElemnt(homePage, "flex");
  }, 1000);
});

// 3D rotat

let musePageY;
let musePageX;
let sensitviti = 0.01;
let mousedown = false;
let rotatY = 0;
let rotatX = 0;
let phoneInTabl = false;

document.addEventListener("mousedown", (e) => {
  if (!e.target.closest(".allSideOfPhone")) {
    if (phoneInTabl == true) mousedown = true;
    musePageY = e.clientY;
    musePageX = e.clientX;
  }
});

document.addEventListener("mouseup", (e) => {
  mousedown = false;
});

document.addEventListener("mousemove", (e) => {
  if (mousedown == true) {
    setTimeout(() => {
      rotatRemoveBtn.style.left = "100px";
    }, 2000);

    deltaX = e.clientX - musePageX;
    deltaY = e.clientY - musePageY;

    rotatY += deltaX * sensitviti;
    rotatX -= deltaY * sensitviti;

    allSideOfPhone.style.transform = `rotateY(${rotatY}deg) rotateX(${rotatX}deg)`;
  }
});

rotatRemoveBtn.addEventListener("click", () => {
  console.log("1");
  rotatY = 0;
  rotatX = 0;
  allSideOfPhone.style.transition = "0.8s";
  allSideOfPhone.style.transform = `rotateY(${rotatY}deg) rotateX(${rotatX}deg)`;
  setTimeout(() => {
    allSideOfPhone.style.transition = "none";
  }, 800);
  setTimeout(() => {
    rotatRemoveBtn.style.left = "-200px";
  }, 1000);
});

// camera move with W key

let isWPressed = false;
let walkInterval;
let translateZ = 170;
let walkStep = 50;
let endWalk = false;

stopWalking = () => {
  allSideRoom.style.animation = "none";
  audioWalk2.pause();
  clearInterval(walkInterval);
};

document.addEventListener("keydown", (e) => {
  if ((e.key === "w" || e.key === "W") && !isWPressed) {
    isWPressed = true;
    if (isWPressed == true) {
      allSideRoom.style.animation = "wallk 0.7s linear infinite alternate";

      walkInterval = setInterval(() => {
        if (translateZ < 620) {
          translateZ += walkStep;
        } else {
          stopWalking();
          endWalk = true;
          tablPhone.style.cursor = 'pointer'
        }
        allSideRoom.style.transform = `translateZ(${translateZ}px)`;
        translateZ = translateZ;
        audioWalk2.currentTime = 0;
        audioWalk2.play();
      }, 700);
    }
  }
});

document.addEventListener("keyup", (e) => {
  if ((e.key === "w" || e.key === "W") && isWPressed) {
    isWPressed = false;
    if (isWPressed == false) {
      stopWalking();
    }
  }
});

tablPhone.addEventListener("click", () => {
  if (endWalk == true) {
    stage3Droom.classList.add("not-active");
    stage3DPhone.classList.remove("not-active");
    phoneInTabl = true;
  }
});
