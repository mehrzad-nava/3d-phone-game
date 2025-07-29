const lockScreen = document.querySelector('.lockScreen');
const clockLockScreen = document.querySelector('.lockScreen .clockLockScreen');
const fingerprintLockScreen = document.querySelector('.lockScreen .lockScreenBottom .fingerprint');

const homePage = document.querySelector('.homePage');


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

    clockLockScreen.innerHTML = `${hours}:${minutes}` ;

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







