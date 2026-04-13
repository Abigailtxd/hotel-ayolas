

document.addEventListener("DOMContentLoaded", () => {
    let slideIndex = 0;
    
    let currentIndex = 0;
    moveToSlide(0);

function showSlides() {
    let slides = document.getElementsByClassName("mySlides");
    
    // Hide all slides
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none"; // Hide all slides
    }
    
    
    slideIndex++;
    
   
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }
    

    if (slideIndex - 1 < slides.length && slideIndex - 1 >= 0) {
        slides[slideIndex - 1].style.display = "block"; 
        slides[slideIndex - 1].classList.add("fade");
         
    }
    
    setTimeout(showSlides, 3000);
}

showSlides();



function moveToSlide(index) {
  const slides = document.querySelector('.slides');
  const totalSlides = document.querySelectorAll('.slide').length;

  currentIndex = (index + totalSlides) % totalSlides; 
  const offset = -currentIndex * 100; 
  slides.style.transform = `translateX(${offset}%)`; 
}













const igElement = document.querySelector('.ig');   
        
     
        if (igElement) {
          
            const observer = new IntersectionObserver((entries, observer) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        
                        igElement.style.animationPlayState = 'running';
                        
                        
                        observer.unobserve(igElement);
                    }
                });
            }, {
                threshold: 0.5 
            });

            observer.observe(igElement);
        }
    



});
