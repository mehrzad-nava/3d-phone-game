const lockScreen = document.querySelector('.lockScreen');
const clockLockScreen = document.querySelector('.lockScreen .clockLockScreen');
const fingerprintLockScreen = document.querySelector('.lockScreen .lockScreenBottom .fingerprint');

const homePage = document.querySelector('.homePage');
const navMenuTop = document.querySelector('.navMenuTop');
const topNav = document.querySelector('.navMenuTop .topNav');
const topNavClockItem = document.querySelector('.navMenuTop .topNav .clock');


// top nav bar in phone

let startY = 0;
let isDragging = false;
let navMenuTopStyleTop = -815;

onMouseUp = () =>{
    isDragging = false;
    if(navMenuTopStyleTop <= -790){
        navMenuTopStyleTop = -805;
        navMenuTop.style.top = navMenuTopStyleTop +'px'; 
        topNav.style.cursor = 'auto';
    }
    document.removeEventListener('mouseup' , onMouseUp)
}

navMenuTop.addEventListener('mousedown' , (e) => {
    startY = e.pageY;
    isDragging = true;
    document.addEventListener('mouseup' , onMouseUp)
    topNav.style.cursor = 'grabbing';
})

navMenuTop.addEventListener('mouseleave' , () => {
    isDragging = false;
})
navMenuTop.addEventListener('mouseenter' , () => {
    topNav.style.cursor = 'grab';
})

navMenuTop.addEventListener('mousemove' , (e) => {
    let movePageY = e.pageY;
    if(isDragging == true){

        if(movePageY > startY &&  navMenuTopStyleTop < 0){

            navMenuTopStyleTop += 5
            navMenuTop.style.top = navMenuTopStyleTop + 'px';

            if(navMenuTopStyleTop > -790){
                navMenuTopStyleTop = 0
                navMenuTop.style.top = navMenuTopStyleTop +'px';
                navMenuTop.classList.add('active')
            }
        }
        else if(movePageY < startY){
            navMenuTopStyleTop += -5
            navMenuTop.style.top = navMenuTopStyleTop + 'px';
            if(navMenuTopStyleTop < -50){
                navMenuTopStyleTop = -805;
                navMenuTop.style.top = navMenuTopStyleTop +'px';
                navMenuTop.classList.remove('active')
            }
        }
    }

})

// display change


DisplayElemnt = (elemtName , display) => {
    elemtName.style.display = display;
}

// lock screen clock time

padZero = (num) => {return num =  num < 10 ? '0' + num : num;}

setInterval(() => {
    const date = new Date()
    hours = padZero(date.getHours());
    minutes = padZero(date.getMinutes());
    seconds = padZero(date.getSeconds());

    clockLockScreen.innerHTML = `${hours}:${minutes}`;
    topNavClockItem.innerHTML = `${hours}:${minutes}`;

    if(clockClickActive == true){
        clockLockScreen.innerHTML = `${hours}:${minutes}:${seconds}` ;
    }

} , 1)

var clockClickActive = false ;

clockLockScreen.addEventListener('click' , () => {
    if(clockClickActive == false){
       clockLockScreen.classList.add('active');
        clockClickActive = true ;
    }
    else{
        clockLockScreen.classList.remove('active');
        clockClickActive = false ;
    }
})

// fingerprint funcion

fingerprintLockScreen.addEventListener('click' , () =>{
    fingerprintLockScreen.style.backgroundImage = 'url(../img/appIcons/fingerprintGif.gif)';
    setTimeout(() => {
        DisplayElemnt(lockScreen , 'none')
        DisplayElemnt(homePage , 'flex')
    } , 1000)
})







