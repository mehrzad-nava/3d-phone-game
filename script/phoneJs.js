const allSideRoom = document.querySelector('.allSideRoom');
const stage3DPhone = document.querySelector('.stage3DPhone');


const phoneFront = document.querySelector('.phoneFront');

const allSideOfPhone = document.querySelector('.allSideOfPhone');

const lockScreen = document.querySelector('.lockScreen');
const clockLockScreen = document.querySelector('.lockScreen .clockLockScreen');
const fingerprintLockScreen = document.querySelector('.lockScreen .lockScreenBottom .fingerprint');

const homePage = document.querySelector('.homePage');
const navMenuTop = document.querySelector('.navMenuTop');
const topNav = document.querySelector('.navMenuTop .topNav');
const topNavClockItem = document.querySelector('.navMenuTop .topNav .clock');
const rangeNav = document.querySelectorAll('.navMenuTop .BottomNav .containerRange .rangeNav');
const rangeNavPercentage = document.querySelectorAll('.navMenuTop .BottomNav .containerRange .rangeNav .Percentage');

const rotatRemoveBtn = document.querySelector('.rotatRemoveBtn');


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

// nav range settings

let rangChange = false;
let rangePageX = 0 ;
let clickRange;
let PercentageWidth
let rangePercentage;

moveChangeFunction = (number) =>{
    PercentageWidth = Math.round((rangeNavPercentage[number].offsetWidth / rangeNav[number].offsetWidth) * 100);
    rangeNav[number].addEventListener('mousemove' , (e)=>{
        if(rangChange == true){            
            rangePageX = e.clientX - clickRange
            rangePercentage = PercentageWidth + (rangePageX * 0.35)
            rangeNavPercentage[number].style.width = rangePercentage + '%';
            isDragging = false
        }
    })      
}

moveChangeFunction(0)
moveChangeFunction(1)

rangeNav[0].addEventListener('mousemove' , (e)=>{
    if(rangChange == true){            
        if(rangePercentage < 100 && rangePercentage > 0){
            phoneFront.style.filter = `brightness(${rangeNavPercentage[0].style.width})`
            if(rangePercentage < 40){
                phoneFront.style.filter = `brightness(40%)`
            }
            else if(rangePercentage > 70){
               phoneFront.style.filter = `brightness(100%)` 
            }
        }
        
    }
})

rangeMouseUp = () =>{
    rangChange = false; 
    isDragging = true
    document.removeEventListener('mouseup' , rangeMouseUp)    
}

rangeNav.forEach((e) => {
    e.addEventListener('mousedown' , (e)=>{
        rangChange = true;
        clickRange = e.clientX;
        isDragging = false
        document.addEventListener('mouseup' , rangeMouseUp)    
    })
    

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
    fingerprintLockScreen.classList.add('onclick')
    setTimeout(() => {
        DisplayElemnt(lockScreen , 'none')
        DisplayElemnt(homePage , 'flex')
    } , 1000)
})

// 3D rotat

let musePageY ;
let musePageX ;
let sensitviti = 0.01;
let mousedown = false ;
let rotatY = 0;
let rotatX = 0;

document.addEventListener('mousedown' , (e) => {
    if(!e.target.closest('.allSideOfPhone')){
        mousedown = true;
        musePageY = e.clientY;
        musePageX = e.clientX;
    }
})

document.addEventListener('mouseup' , (e) => {
        mousedown = false;
})

document.addEventListener('mousemove' , (e) => {
        if(mousedown == true){
            setTimeout(()=>{
               rotatRemoveBtn.style.left = '100px' 
            } , 2000)
            
            deltaX = e.clientX - musePageX ;
            deltaY = e.clientY - musePageY ;

            rotatY += deltaX * sensitviti ;
            rotatX -= deltaY * sensitviti ;

            allSideOfPhone.style.transform = `rotateY(${rotatY}deg) rotateX(${rotatX}deg)`
        }
})

rotatRemoveBtn.addEventListener('click' , () => {
    console.log('1')
    rotatY = 0;
    rotatX = 0 ;
    allSideOfPhone.style.transition = '0.8s';
    allSideOfPhone.style.transform = `rotateY(${rotatY}deg) rotateX(${rotatX}deg)`
    setTimeout(()=> {
    allSideOfPhone.style.transition = 'none';
    } , 800)
    setTimeout(()=> {
        rotatRemoveBtn.style.left = '-200px' 
    },1000)
})

// camera move with W key

let isWPressed = false;

document.addEventListener('keydown' , (e)=>{
    if((e.key === 'w' || e.key === 'W') && !isWPressed){
        isWPressed = true;
        allSideRoom.style.animation = 'moveRoom  3s linear forwards'
        stage3DPhone.style.animation = 'phoneMove 3s linear forwards'
    }
})

let phoneInTabl = true;

stage3DPhone.onclick = () => {
    if(phoneInTabl == true){
        stage3DPhone.style.animation = 'none';
        stage3DPhone.classList.add('active');
        phoneInTabl = false;
    }
}








