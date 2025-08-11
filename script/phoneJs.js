// top nav bar in phone

let navTop = false;

navMenuTop.addEventListener('click' , (e)=>{
  if(navTop == false){
    navMenuTop.classList.add('active')
    navTop = true;
  }
  else if(navTop == true && !e.target.closest('.navMenuTop > ul > li')){
    console.log('1')
    navMenuTop.classList.remove('active')
    navTop = false;
  }
})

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

document.addEventListener("mousedown", (e) => {
  if (!e.target.closest(".allSideOfPhone")) {
    if (stage3Droom.classList.contains("not-active")) mousedown = true;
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
    }, 1000);

    deltaX = e.clientX - musePageX;
    deltaY = e.clientY - musePageY;

    rotatY += deltaX * sensitviti;
    rotatX -= deltaY * sensitviti;

    allSideOfPhone.style.transform = `rotateY(${rotatY}deg) rotateX(${rotatX}deg)`;
  }
});

rotatRemoveBtn.addEventListener("click", () => {
  rotatY = 0;
  rotatX = 0;
  allSideOfPhone.style.transition = "0.8s";
  allSideOfPhone.style.transform = `rotateY(${rotatY}deg) rotateX(${rotatX}deg)`;
  setTimeout(() => {
    allSideOfPhone.style.transition = "none";
  }, 800);
  setTimeout(() => {
    rotatRemoveBtn.style.left = "-200px";
  }, 800);
});

// camera move with W key || walk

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
  }
});
