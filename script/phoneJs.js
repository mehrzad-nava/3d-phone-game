// display change

DisplayElemnt = (elemntName, display) => {
  elemntName.style.display = display;
};

// music player

mainMusicItems.forEach((el) => {
  el.addEventListener("click", () => {
    musicPlyerAppPhone.classList.add("inMusicShow");
  });
});

backMisucBtn.addEventListener("click", () => {
  musicPlyerAppPhone.classList.remove("inMusicShow");
});

createMusicEl = (varNum) =>{
  let musicItems = document.createElement('div')
  musicItems.classList.add('musicItems')

  let musicImage = document.createElement('div')
  musicImage.classList.add('musicImage')

  let musicName = document.createElement('div')
  musicName.classList.add('musicName')

  let nameContainer = document.createElement('div')

  let singerName = document.createElement('div')
  singerName.classList.add('singerName')
  let imgMusic = document.createElement('img')

  showMusics.appendChild(musicItems)
    musicItems.appendChild(musicImage)
      musicImage.appendChild(imgMusic)
    musicItems.appendChild(nameContainer)
      nameContainer.appendChild(musicName)
      nameContainer.appendChild(singerName)

    imgMusic.src = `img/musicPlayer/musicImg/${musicPlayerJson[varNum].musicIcone}`
    musicName.innerText = musicPlayerJson[varNum].nameM
    singerName.innerText = musicPlayerJson[varNum].singerN
}

SetMusicEl = () =>{
  for(i=0 ; i < musicPlayerJson.length ; i++){
    createMusicEl(i)
  }
}

SetMusicEl()
const musicItemsAll = document.querySelectorAll(".musicPlyerAppPhone .showMusics .musicItems");


let ifMusicPlayed = false

musicPlay = (num) =>{
  musicClickedId = musicPlayerJson[num].imgId
  musicClickedIcone = musicPlayerJson[num].musicIcone
  audioMusic.src = `img/musicPlayer/musics/${musicClickedId}`
  lastMusicImg.style.backgroundImage = `url(../img/musicPlayer/musicImg/${musicClickedIcone})`
  audioMusic.play()
  showBottomMusic.classList.add('played')
  ifMusicPlayed = true
}

musicPause = () =>{
  audioMusic.pause()
  showBottomMusic.classList.remove('played')
  ifMusicPlayed = false
}

let numSave = -1
let lastMusicNum = 0

musicItemsClickFunction = (num) =>{
  lastMusicNum = num
  if(numSave == num){
    musicPause()
    numSave = -1
    return
  }
  numSave = num
  musicPlay(num)
}

musicItemsAll.forEach((el , num) => {
  el.addEventListener('click', ()=>{
    musicItemsClickFunction(num)
  })
})

playAndPaues = (lastNum) =>{
  if(!ifMusicPlayed) musicPlay(lastNum)
    else{
      musicPause()
      numSave = -1
    }
}


playAndPuseBtn.addEventListener('click' , ()=>{
  playAndPaues(lastMusicNum)
})

beforAndAfterBtn = (stepNum) =>{
  lastMusicNum = lastMusicNum + (stepNum)
  musicPlay(lastMusicNum)
}

afterMusicBtn.addEventListener('click' , ()=>{
  beforAndAfterBtn(1)
})

beforeMusicBtn.addEventListener('click' , ()=>{
  beforAndAfterBtn(-1)
})

// gallery

for (let i = 0; i < galleryImg.length; i++) {
  let images = document.createElement("div");
  images.classList.add("images");
  let img = document.createElement("img");
  img.src = galleryImg[i].address;
  galContainer.appendChild(images);
  images.appendChild(img);
}

cameraAndLikeImg.forEach((el, num) => {
  el.addEventListener("click", () => {
    imageContainer.style.display = "flex";
    galTextspan.innerText = `${galleryImg.length} images`;
    if (num == 0) galTextH3.innerText = "Camera";
    else galTextH3.innerText = "Like";
  });
});

galBackBtn.addEventListener("click", () => {
  imageContainer.style.display = "none";
});
// call

callNumber = (x) => {
  showNumberCall.value += x;
};

callDelet = () => {
  showNumberCall.value = showNumberCall.value.slice(0, -1);
};

callAllDelet = () => {
  showNumberCall.value = "";
};

// camera btn change

changeCamModeBtn = (x, num) => {
  for (let i = 0; i < cameraTextBtn.length; i++) {
    cameraTextBtn[i].classList.remove("selected");
  }
  cameraTextBtn[num].classList.add("selected");
  containerTextBtn.style.left = x + "px";
};

// camera video

async function startCamera() {
  try {
    const stream = await navigator.mediaDevices.getUserMedia({ video: true });

    document.getElementById("cameraVideo").srcObject = stream;
  } catch (err) {
    console.error("دسترسی به دوربین رد شد :", err);
  }
}

startCamera();

// sms el

for (i = 0; i < 50; i++) {
  let messege = document.createElement("div");
  messege.classList.add("messege");
  let profMas = document.createElement("div");
  profMas.classList.add("profMas");
  let textMas = document.createElement("div");
  textMas.classList.add("textMas");
  let span = document.createElement("span");

  textMas.innerText = `دوسته اجتماعی ${i + 1}`;
  span.innerText = "hello";

  smsItemContainer.appendChild(messege);
  messege.appendChild(profMas);
  messege.appendChild(textMas);
  textMas.appendChild(span);
}

smsItemContainer.addEventListener("scroll", () => {
  let scrollY = smsItemContainer.scrollTop;
  if (scrollY > 60) {
    smsAppPhone.classList.add("scroll");
  } else {
    smsAppPhone.classList.remove("scroll");
  }
});

// Sms Search

smsSearch.addEventListener("click", () => {
  smsInputSearch.classList.add("searchActive");
});

backSearchSmsBtn.addEventListener("click", () => {
  smsInputSearch.classList.remove("searchActive");
});

// appIcone click

appOpeningAndClose = (el, contain, appName, display) => {
  if (el.classList.contains(`${contain}`)) {
    appName.style.display = `${display}`;
    appName.style.animation = "openApp 0.1s linear";
    setTimeout(() => {
      appName.style.animation = "none";
    }, 200);
    if (contain == "musicPlayer") {
      topNav.style.filter = "invert()";
      homeIndicator.style.filter = "invert()";
    }
    homeIndicator.onclick = () => {
      appName.style.animation = "openApp 0.2s linear reverse";
      setTimeout(() => {
        appName.style.display = "none";
      }, 100);
      if (contain == "musicPlayer") {
        topNav.style.filter = "none";
        homeIndicator.style.filter = "none";
      }
    };
  }
};

appIcone.forEach((el) => {
  el.addEventListener("click", () => {
    appOpeningAndClose(el, "sms", smsAppPhone, "block");
    appOpeningAndClose(el, "camera", cameraAppPhone, "block");
    appOpeningAndClose(el, "call", callAppPhone, "flex");
    appOpeningAndClose(el, "gallery", galleryAppPhone, "block");
    appOpeningAndClose(el, "musicPlayer", musicPlyerAppPhone, "block");
  });
});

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

navbarItems.forEach((el) => {
  el.addEventListener("click", () => {
    if (!el.classList.contains("activeClick")) {
      el.classList.add("activeClick");
    } else {
      el.classList.remove("activeClick");
    }
  });
});

// nav range settings

let mouseDownRange = false;
let startRagne;
let moveRange;
let widthRange;

rangeNav.forEach((el) => {
  el.addEventListener("mousedown", (e) => {
    startRagne = e.clientX;
    mouseDownRange = true;
  });
});

rangeNav.forEach((el, elNum) => {
  el.addEventListener("mousemove", (e) => {
    if (mouseDownRange) {
      widthRange =
        (rangeNavPercentage[elNum].offsetWidth / el.offsetWidth) * 100;
      moveRange = (e.clientX - startRagne) * 0.08;
      widthRange = widthRange + moveRange;

      if (widthRange > 0 && widthRange < 100) {
        rangeNavPercentage[elNum].style.width = `${widthRange}%`;

        if (elNum == 0 && widthRange > 40) {
          phoneFront.style.filter = `brightness(${widthRange}%)`;
        }
      }
    }
  });
});

rangeNav.forEach((el) => {
  el.addEventListener("mouseup", () => {
    mouseDownRange = false;
  });
});

rangeNav.forEach((el) => {
  el.addEventListener("mouseleave", () => {
    mouseDownRange = false;
  });
});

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

walkInRoom = () => {
  if (!stage3Droom.classList.contains("not-active") && translateZRoom < 470) {
    allSideRoom.style.animation = "wallk 0.7s linear infinite alternate";
    walkInterval = setInterval(() => {
      translateZRoom += walkStep;
      allSideRoom.style.transform = `translateZ(${translateZRoom}px)`;
      audioWalk2.play();
      if (
        !stage3Droom.classList.contains("not-active") &&
        translateZRoom >= 470
      ) {
        translateZRoom = translateZRoom;
        stopWalking();
        endWalk = true;
      }
    }, 700);
  }
};

document.addEventListener("keydown", (e) => {
  if ((e.key === "w" || e.key === "W") && !isWPressed) {
    isWPressed = true;
    if (isWPressed == true) {
      wallkInYard();
      walkInRoom();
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
    cssStyle.href = "style/room.css";
  }
});

yardGarageDoor.addEventListener("click", () => {
  if (openDoor == true) {
    stage3Dyard.classList.add("not-active");
    stage3Dgarage.classList.remove("not-active");
    cssStyle.href = "style/garage.css";
  }
});

tablPhone.addEventListener("click", () => {
  if (endWalk == true) {
    stage3Droom.classList.add("not-active");
    stage3DPhone.classList.remove("not-active");
    cssStyle.href = "style/phone.css";
  }
});

carGarage.addEventListener("click", () => {
  stage3Dgarage.classList.add("not-active");
  carview.classList.remove("not-active");
  cssStyle.href = "style/car3D.css";
});
