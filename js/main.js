'use strict'
const lightContainer = document.querySelector('.light-container');
const lightBox = document.querySelector('.light-box');
const images = Array.from(document.querySelectorAll('.item img'));
const colseItem = document.getElementById('close');
const prevItem = document.getElementById('prev');
const nextItem = document.getElementById('next');
let curentIndex = 0;

for (let i = 0 ; i < images.length ; i++) {
    images[i].addEventListener('click' , function(e){
         curentIndex = images.indexOf(e.target);
        
        
        let curentSrc =  this.getAttribute('src');
        lightBox.style.backgroundImage = `url(${curentSrc})`
        lightContainer.classList.remove('d-none');
    })
}

colseItem.addEventListener('click' , function(){
    lightContainer.classList.add('d-none');
})

nextItem.addEventListener('click' , function(){
    curentIndex++;
    if (curentIndex == images.length) {
        curentIndex = 0 ;
    }
    let curentSrc = images[curentIndex].getAttribute('src');
    lightBox.style.backgroundImage = `url(${curentSrc})`;
    
})

prevItem.addEventListener('click', function(){
    curentIndex--;
    if (curentIndex < 0){
        curentIndex = images.length - 1;
    }
    let curentSrc = images[curentIndex].getAttribute('src');
    lightBox.style.backgroundImage = `url(${curentSrc})`;
    
})
