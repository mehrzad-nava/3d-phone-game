// top nav bar in phone

let navTop = false;

navMenuTop.addEventListener("click", (e) => {
  if (navTop == false) {
    navMenuTop.classList.add("active");
    navTop = true;
  } else if (navTop == true && !e.target.closest(".navMenuTop > ul > li")) {
    navMenuTop.classList.remove("active");
    navTop = false;
  }
});

// nav items click 

let navTopPhoneItems = false

navbarItems.forEach((el)=>{
  el.addEventListener('click', ()=>{
    if(!navTopPhoneItems){
      el.style.backgroundColor = 'rgba(225,225,225,0.7)';
      navTopPhoneItems = true
    }
    else{
      el.style.backgroundColor = 'rgba(5, 5, 5, 0.2)'
      navTopPhoneItems = false
    }
  })
})

// nav range settings

// display change

DisplayElemnt = (elemntName, display) => {
  elemntName.style.display = display;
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

// let musePageY;
// let musePageX;
// let sensitviti = 0.01;
// let mousedown = false;
// let rotatY = 0;
// let rotatX = 0;

// document.addEventListener("mousedown", (e) => {
//   if (!e.target.closest(".allSideOfPhone")) {
//     if (!stage3DPhone.classList.contains("not-active")
//     || !carview.classList.contains("not-active")){mousedown = true;}
//     musePageY = e.clientY;
//     musePageX = e.clientX;
//   }
// });

// document.addEventListener("mouseup", (e) => {
//   mousedown = false;
// });

// document.addEventListener("mousemove", (e) => {
//   if (mousedown == true) {
//     setTimeout(() => {
//       rotatRemoveBtn.style.left = "100px";
//     }, 1000);

//     deltaX = e.clientX - musePageX;
//     deltaY = e.clientY - musePageY;

//     rotatY += deltaX * sensitviti;
//     rotatX -= deltaY * sensitviti;

//     if(!stage3DPhone.classList.contains("not-active")){
//       allSideOfPhone.style.transform = `rotateY(${rotatY}deg) rotateX(${rotatX}deg)`;
//     }
//     if(!carview.classList.contains("not-active")){
//       allSideCar.style.transform = `rotateY(${rotatY}deg) rotateX(${rotatX}deg)`;
//     }

    
//   }
// });

// rotatRemoveBtn.addEventListener("click", () => {
//   rotatY = 0;
//   rotatX = 0;
//   allSideOfPhone.style.transition = "0.8s";
//   allSideOfPhone.style.transform = `rotateY(${rotatY}deg) rotateX(${rotatX}deg)`;
//   allSideCar.style.transition = " 0.8s";
//   allSideCar.style.transform = `rotateY(${rotatY}deg) rotateX(${rotatX}deg)`;
//   setTimeout(() => {
//     allSideOfPhone.style.transition = "none";
//     allSideCar.style.transition = "none";
//   }, 800);
//   setTimeout(() => {
//     rotatRemoveBtn.style.left = "-200px";
//   }, 800);
// });

// camera move with W key || walk

let isWPressed = false;
let walkInterval;
let translateZRoom = 170;
let translateZYard = 340;
let walkStep = 50;
let endWalk = false;
let openDoor = false;

stopWalking = () => {
  allSideRoom.style.animation = "none";
  yardAllSide.style.animation = "none";
  audioWalk2.pause();
  clearInterval(walkInterval);
};

wallkInYard = () => {
  if (!stage3Dyard.classList.contains("not-active") && translateZYard < 540) {
    yardAllSide.style.animation = "wallk 0.6s linear infinite alternate";
    walkInterval = setInterval(() => {
      translateZYard += walkStep + 20;
      yardAllSide.style.transform = `translateZ(${translateZYard}px) translateY(-700px)`;
      if (translateZYard >= 540) {
        translateZYard = translateZYard;
        stopWalking();
        yardAllSide.classList.add("openDoorActive");
        openDoor = true;
      }
    }, 600);
  }
};

walkInRoom = () =>{
  if (!stage3Droom.classList.contains("not-active") && translateZRoom < 470) {
    allSideRoom.style.animation = "wallk 0.7s linear infinite alternate";
    walkInterval = setInterval(() => {
      translateZRoom += walkStep;
      allSideRoom.style.transform = `translateZ(${translateZRoom}px)`;
      audioWalk2.play();
      console.log(translateZRoom)
      if(!stage3Droom.classList.contains("not-active") && translateZRoom >= 470){
        translateZRoom = translateZRoom;
        stopWalking();
        endWalk = true
      }
    }, 700);
  }
}

document.addEventListener("keydown", (e) => {
  if ((e.key === "w" || e.key === "W") && !isWPressed) {
    isWPressed = true;
    if (isWPressed == true) {
      wallkInYard();
      walkInRoom()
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

yardHomeDoor.addEventListener("click", () => {
  if (openDoor == true) {
    stage3Dyard.classList.add("not-active");
    stage3Droom.classList.remove("not-active");
    cssStyle.href = "style/room.css"
  }
});

yardGarageDoor.addEventListener("click", () => {
  if (openDoor == true) {
    stage3Dyard.classList.add("not-active");
    stage3Dgarage.classList.remove("not-active");
    cssStyle.href = "style/garage.css"
  }
});

tablPhone.addEventListener("click", () => {
  if (endWalk == true) {
    stage3Droom.classList.add("not-active");
    stage3DPhone.classList.remove("not-active");
    cssStyle.href = "style/phone.css"
  }
});

carGarage.addEventListener("click", () => {
    stage3Dgarage.classList.add("not-active");
    carview.classList.remove("not-active");
    cssStyle.href = "style/car3D.css"
});
