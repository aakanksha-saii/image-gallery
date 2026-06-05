const images = document.querySelectorAll('.gallery img');
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const closeBtn = document.querySelector('.close');
const prevBtn = document.querySelector('.prev');
const nextBtn = document.querySelector('.next');

let currentIndex = 0;

function showImage(index){
    lightboxImg.src = images[index].src;
}

images.forEach((img,index)=>{
    img.addEventListener('click',()=>{
        currentIndex=index;
        showImage(currentIndex);
        lightbox.style.display='flex';
    });
});

closeBtn.addEventListener('click',()=>{
    lightbox.style.display='none';
});

nextBtn.addEventListener('click',()=>{
    currentIndex=(currentIndex+1)%images.length;
    showImage(currentIndex);
});

prevBtn.addEventListener('click',()=>{
    currentIndex=(currentIndex-1+images.length)%images.length;
    showImage(currentIndex);
});

lightbox.addEventListener('click',(e)=>{
    if(e.target===lightbox){
        lightbox.style.display='none';
    }
});

function filterImages(category){
    const imgs=document.querySelectorAll('.gallery img');

    imgs.forEach(img=>{
        if(category==='all' || img.dataset.category===category){
            img.style.display='block';
        }else{
            img.style.display='none';
        }
    });
}