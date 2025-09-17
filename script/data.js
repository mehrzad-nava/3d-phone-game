const stage3Dyard = document.querySelector(".stage3Dyard");
const yardAllSide = document.querySelector(".stage3Dyard .yardAllSide");
const yardHomeDoor = document.querySelector(
  ".yardAllSide .homeYard .yardHomeDoor"
);
const yardGarageDoor = document.querySelector(
  ".yardAllSide .garageYard .yardGarageDoor"
);

const stage3Dgarage = document.querySelector(".stage3Dgarage");
const allSideGarage = document.querySelector(".allSideGarage");
const carGarage = document.querySelector(".allSideGarage > .carGarage");

const carview = document.querySelector(".carview");
const stage3Dcar = document.querySelector(".stage3Dcar");
const allSideCar = document.querySelector(".stage3Dcar .allSideCar");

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
const homeIndicator = document.querySelector(".homeIndicator");
const appIcone = document.querySelectorAll(".appIcone");
const navMenuTop = document.querySelector(".navMenuTop");
const topNav = document.querySelector(".navMenuTop .topNav");
const topNavClockItem = document.querySelector(".navMenuTop .topNav .clock");
const navbarItems = document.querySelectorAll(".BottomNav .navbarItems");
const rangeNav = document.querySelectorAll(
  ".navMenuTop .BottomNav .containerRange .rangeNav"
);
const rangeNavPercentage = document.querySelectorAll(
  ".navMenuTop .BottomNav .containerRange .rangeNav .Percentage"
);

const cameraAppPhone = document.querySelector(".cameraAppPhone");
const containerTextBtn = document.querySelector(".cameraAppPhone .bottom");
const cameraTextBtn = document.querySelectorAll(".cameraAppPhone .bottom span");

const smsAppPhone = document.querySelector(".smsAppPhone");
const smsSearch = document.querySelector(
  ".smsAppPhone .container .center .smsSearch "
);
const smsInputSearch = document.querySelector(
  ".smsAppPhone .container .center"
);
const backSearchSmsBtn = document.querySelector(
  ".container .center > nav > .backSearchSmsBtn"
);
const smsItemContainer = document.querySelector(
  ".smsAppPhone .container .main .mainItemContainer "
);

const callAppPhone = document.querySelector(".callAppPhone");
const showNumberCall = document.querySelector(".showNumberCall");

const galleryAppPhone = document.querySelector(".galleryAppPhone");
const imageContainer = document.querySelector(".galleryAppPhone .mainGal .imageContainer");
const galContainer = document.querySelector(".galleryAppPhone .mainGal .imageContainer .galContainer");
const galTextH3 = document.querySelector(".galleryAppPhone .mainGal .imageContainer .top .text h3");
const galTextspan = document.querySelector(".galleryAppPhone .mainGal .imageContainer .top .text span");
const galBackBtn = document.querySelector(".galleryAppPhone .mainGal .imageContainer .top .back");
const cameraAndLikeImg = document.querySelectorAll(".galleryAppPhone .mainGal .cameraAndLikeImg");

const musicPlyerAppPhone = document.querySelector(".musicPlyerAppPhone");
const mainMusic = document.querySelector(".musicPlyerAppPhone .mainMusic");
const mainMusicItems = document.querySelectorAll(".musicPlyerAppPhone .mainMusic > div");
const backMisucBtn = document.querySelector(".musicPlyerAppPhone .top .backMisucBtn");
const rotatRemoveBtn = document.querySelector(".rotatRemoveBtn");

const galleryImg = [
  { id: 1, address: "img/gallery/01.jpg" },
  { id: 2, address: "img/gallery/02.JPEG" },
  { id: 3, address: "img/gallery/03.jpg" },
  { id: 4, address: "img/gallery/04.jpg" },
  { id: 5, address: "img/gallery/05.JPEG" },
  { id: 6, address: "img/gallery/06.jpg" },
  { id: 7, address: "img/gallery/07.jpg" },
  { id: 8, address: "img/gallery/08.jpg" },
  { id: 9, address: "img/gallery/09.jpg" },
  { id: 10, address: "img/gallery/10.jpg" },
  { id: 11, address: "img/gallery/11.jpg" },
  { id: 12, address: "img/gallery/12.jpg" },
  { id: 13, address: "img/gallery/13.jpg" },
  { id: 14, address: "img/gallery/14.jpg" },
  { id: 15, address: "img/gallery/15.jpg" },
  { id: 16, address: "img/gallery/16.jpg" },
  { id: 17, address: "img/gallery/17.jpg" },
  { id: 18, address: "img/gallery/18.jpg" },
];

const showMusics = document.querySelector(".musicPlyerAppPhone .showMusics");
const showBottomMusic = document.querySelector(".musicPlyerAppPhone .showBottomMusic");
const lastMusicImg = document.querySelector(".musicPlyerAppPhone .showBottomMusic .lastMusicImg");
const audioMusic = document.querySelector(".musicPlyerAppPhone .showMusics .audioMusic");
const playAndPuseBtn = document.querySelector(".musicPlyerAppPhone .container .controlMusicContainer .playAndPuseBtn");
const afterMusicBtn = document.querySelector(".musicPlyerAppPhone .container .controlMusicContainer .afterMusicBtn");
const beforeMusicBtn = document.querySelector(".musicPlyerAppPhone .container .controlMusicContainer .beforeMusicBtn");

const musicPlayerJson = [
  { id: 0, musicIcone: "biGharar.jpg", imgId: "Arman Garshasbi - Bi Gharar.mp3", nameM : "Bi Gharar", singerN: "Arman Garshasbi"},
  { id: 1, musicIcone: "eshgh-ke-dar-mizane.jpg" , imgId: "Hayedeh - Shahre Ashoob (320).mp3", nameM : "eshgh ke dar mizane", singerN: "Hayedeh"},
  { id: 2, musicIcone: "hamGonah.jpg", imgId: "Alireza-Ghorbani-Ham-Gonah-320.mp3", nameM : "Ham Gonah", singerN: "Alireza Ghorbani"},
  { id: 3, musicIcone: "harfeTaze.jpg", imgId: "Harfe Tazeh.mp3", nameM : "Harfe Tazeh", singerN: "Hayedeh ft Mahasti"},
  { id: 4, musicIcone: "kojaee.jpg", imgId: "Shahin Najafi - Kojaei (Acoustic Version).mp3", nameM : "Kojaei", singerN: "Shahin Najafi"},
  { id: 5, musicIcone: "napors.jpg", imgId: "Nalepale - Napors - Sadegh.mp3", nameM : "Napors", singerN: "Sadegh"},
  { id: 6, musicIcone: "neverLoveAgain.jpg", imgId: "Never Love Again - Eminem.mp3", nameM : "Never Love Again", singerN: "Eminem"}
]
